/* eslint-disable max-len, indent, comma-dangle, operator-linebreak */
const functions = require("firebase-functions");
const admin = require("firebase-admin");
const axios = require("axios");
const cors = require("cors")({origin: true});

admin.initializeApp();
const db = admin.firestore();

/**
 * GET /todayMatches?date=YYYY-MM-DD&league=39
 * Adds timezone=Europe/Vienna and returns a small demo fallback if
 * empty.
 */
exports.todayMatches = functions.https.onRequest((req, res) => {
  cors(req, res, async () => {
    try {
      const apiKey = functions.config().apifootball.key;
      const host = "api-football-v1.p.rapidapi.com";
      const tz = "Europe/Vienna";

      const todayVienna = new Date().toLocaleDateString(
        "en-CA",
        {timeZone: tz}
      ); // YYYY-MM-DD

      const date = (req.query.date || todayVienna).trim();
      const league = req.query.league ? String(req.query.league) : null;

      const params = new URLSearchParams({date, timezone: tz});
      if (league) params.append("league", league);

      const qs = params.toString();
      const url = "https://" + host + "/v3/fixtures?" + qs;

      const response = await axios.get(url, {
        headers: {
          "X-RapidAPI-Key": apiKey,
          "X-RapidAPI-Host": host
        }
      });

      const src = (response.data && response.data.response)
        ? response.data.response
        : [];

      const matches = src.map((m) => ({
        id: String(m.fixture.id),
        home: m.teams.home.name,
        away: m.teams.away.name,
        kickoff: m.fixture.date,
        competition: m.league.name,
        leagueId: m.league.id
      }));

      if (matches.length === 0) {
        return res.json({
          matches: [
            {
              id: "demo-1",
              home: "FC Barcelona",
              away: "Real Madrid",
              kickoff: new Date().toISOString(),
              competition: "LaLiga"
            },
            {
              id: "demo-2",
              home: "Man City",
              away: "Liverpool",
              kickoff: new Date().toISOString(),
              competition: "Premier League"
            }
          ]
        });
      }

      res.json({matches});
    } catch (err) {
      const status = err.response && err.response.status;
      const data = err.response && err.response.data;
      try {
        console.error(
          "API-FOOTBALL ERROR",
          status,
          JSON.stringify(data)
        );
      } catch (_) {
        console.error("API-FOOTBALL ERROR", status);
      }
      // Demo fallback so the app keeps working even if API fails
      res.json({
        matches: [
          {
            id: "demo-1",
            home: "FC Barcelona",
            away: "Real Madrid",
            kickoff: new Date().toISOString(),
            competition: "LaLiga"
          },
          {
            id: "demo-2",
            home: "Man City",
            away: "Liverpool",
            kickoff: new Date().toISOString(),
            competition: "Premier League"
          }
        ]
      });
    }
  });
});

/**
 * POST /predict
 * Authorization: Bearer <Firebase ID token>
 * Body: { matchId, choice } where choice is HOME/AWAY/DRAW
 */
exports.predict = functions.https.onRequest((req, res) => {
  cors(req, res, async () => {
    if (req.method !== "POST") {
      res.status(405).send("Method Not Allowed");
      return;
    }

    try {
      const authHeader = req.headers.authorization || "";
      if (!authHeader.startsWith("Bearer ")) {
        res.status(401).send("Unauthorized");
        return;
      }
      const idToken = authHeader.split("Bearer ")[1];
      const decoded = await admin.auth().verifyIdToken(idToken);

      const body = req.body || {};
      const matchId = body.matchId ? String(body.matchId) : "";
      const choice = body.choice ? String(body.choice) : "";

      if (!matchId || !choice) {
        res.status(400).json({error: "missing_fields"});
        return;
      }

      await db.collection("predictions").add({
        userId: decoded.uid,
        matchId,
        choice,
        createdAt: admin.firestore.FieldValue.serverTimestamp()
      });

      res.json({ok: true});
    } catch (err) {
      console.error(err);
      res.status(401).send("Unauthorized");
    }
  });
});

import "dotenv/config";
import express from "express";
import session from "express-session";
import passport from "passport";
import OpenIDConnectStrategy from "passport-openidconnect";

const app = express();

app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
  }),
);
app.use(passport.initialize());
app.use(passport.session());

passport.use(
  "ottospace",
  new OpenIDConnectStrategy(
    {
      issuer: "https://auth.ottospace.co",
      authorizationURL: "https://auth.ottospace.co/authorize",
      tokenURL: "https://auth.ottospace.co/token",
      userInfoURL: "https://auth.ottospace.co/userinfo",
      clientID: process.env.OTTOSPACE_CLIENT_ID,
      clientSecret: process.env.OTTOSPACE_CLIENT_SECRET,
      callbackURL: "http://localhost:3000/auth/callback",
      scope: ["openid", "profile", "email"],
      pkce: true,
      state: true,
    },
    (_iss, profile, done) => done(null, profile),
  ),
);

passport.serializeUser((user, done) => done(null, user));
passport.deserializeUser((obj, done) => done(null, obj));

app.get("/auth/login", passport.authenticate("ottospace"));
app.get(
  "/auth/callback",
  passport.authenticate("ottospace", { failureRedirect: "/" }),
  (_req, res) => res.redirect("/"),
);
app.post("/auth/logout", (req, res) => {
  req.logout(() => res.redirect("/"));
});

app.get("/", (req, res) => {
  if (!req.user) {
    return res.send(`<h1>OttoSpace + Passport</h1>
      <a href="/auth/login">Sign in with OttoSpace</a>`);
  }
  res.send(`<h1>Hello, ${req.user.displayName ?? req.user.id}</h1>
    <pre>${JSON.stringify(req.user, null, 2)}</pre>
    <form method="post" action="/auth/logout"><button>Sign out</button></form>`);
});

app.listen(3000, () => console.log("http://localhost:3000"));

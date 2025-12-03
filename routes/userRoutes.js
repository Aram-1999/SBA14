const express = require('express')
const userController = require('../controllers/userController')
const passport = require('passport')

const {authMiddleware, adminOnly, signToken} = require('../middlewares/auth')

const userRouter = express.Router();

userRouter.get('/', authMiddleware, adminOnly, userController.getAllUsers)

userRouter.get('/:id', userController.getUserById)

userRouter.post('/register', userController.registerUser)

userRouter.post('/login', userController.loginUser )

userRouter.get(
  '/auth/github',
  passport.authenticate('github', { scope: ['user:email'] }) // Request email scope
);

userRouter.get(
  '/auth/github/callback',
  passport.authenticate('github', {
    failureRedirect: '/login', // Where to redirect if user denies
    session: false // We are using tokens, not sessions
  }),
  (req, res) => {
    // At this point, `req.user` is the user profile returned from the verify callback.
    // We can now issue our own JWT to the user.
    const token = signToken(req.user);
    // Redirect the user to the frontend with the token, or send it in the response
    res.redirect(`http://localhost:5173?token=${token}`);
  }
);

module.exports = userRouter
import getUserController from "../controllers/getuser.js";
import getUsersController from "../controllers/getUsers.js";
import updateUserController from "../controllers/updateUser.js";
import createuserController from "../controllers/createUser.js";
import deleteUserController from "../controllers/deleteUser.js";
import methodNotAllowed from "../middlewares/methodNotAllowed.js";
import express from 'express';

const router = express.Router();



router.route("/")
    .get(getUsersController)
    .post(createuserController)
    .all(methodNotAllowed(["GET","POST"]))

//ruta dinamica

router.route("/:id")
    .get(getUserController)
    .put(updateUserController)
    .delete(deleteUserController)
    .all(methodNotAllowed(["GET","PUT","DELETE"]))

export default router;
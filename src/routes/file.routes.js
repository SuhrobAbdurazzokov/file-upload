import { Router } from "express";
import FileUploadController from "../controllers/file.controller.js";
import { uploadFile } from "../helpers/file-upload.js";

const router = Router();

router.post(
    "/upload",
    uploadFile.array("files", 5),
    FileUploadController.createFile
);

export default router;

import multer from "multer";
import { extname, join } from "path";
import { existsSync, mkdirSync } from "fs";

function getUploadPath(mimeType) {
    if (mimeType.startsWith("image/")) return "uploads/images";
    if (mimeType.startsWith("video/")) return "uploads/videos";
    return "uploads/others";
}

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        const uploadPath = getUploadPath(file.mimetype);
        const fullPath = join(process.cwd(), uploadPath);

        if (!existsSync(fullPath)) {
            mkdirSync(fullPath, { recursive: true });
        }

        cb(null, fullPath);
    },
    filename: function (req, file, cb) {
        const uniqueName = Date.now() + "-" + Math.round(Math.random() * 1e9);
        const ext = extname(file.originalname);
        cb(null, `${uniqueName}${ext}`);
    },
});

function fileFilter(req, file, cb) {
    const allowedTypes = [
        "image/png",
        "image/jpg",
        "image/pdf",

        "image/jpeg",
        "video/mp4",
        "video/quicktime",
        "video/x-msvideo",
    ];
    if (!allowedTypes.includes(file.mimetype)) {
        return cb(new Error("Yaroqsiz fayl turi!"));
    }
    cb(null, true);
}

export const uploadFile = multer({
    storage,
    fileFilter,
    limits: { fileSize: 5 * 1024 * 1024 },
});

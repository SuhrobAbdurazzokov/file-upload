import { join, relative } from "path";

class FileUploadController {
    async createFile(req, res, next) {
        try {
            const files = req.files;

            if (!files || files.length === 0) {
                return res
                    .status(400)
                    .json({ message: "Hech qanday fayl yuborilmadi" });
            }

            const response = files.map((file) => {
                return {
                    original_name: file.originalname,
                    store_name: file.filename,
                    mime_type: file.mimetype,
                    size: file.size,
                    path: relative(process.cwd(), file.path).replace(
                        /\\/g,
                        "/"
                    ),
                };
            });

            res.status(201).json({ files: response });
        } catch (error) {
            next(error);
        }
    }
}

export default new FileUploadController();

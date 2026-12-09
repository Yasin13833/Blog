import sharp from "sharp";
import fs from "fs/promises";
import path from "path";

const convertFile = async (file) => {

    // فقط عکس‌ها تبدیل شوند
    if (!file.mimetype.startsWith("image/")) {
        return file;
    }

    const newFilename = `${path.parse(file.filename).name}.webp`;
    const newPath = path.join(file.destination, newFilename);

    await sharp(file.path)
        .webp({ quality: 80 })
        .toFile(newPath);

    // حذف فایل اصلی
    await fs.unlink(file.path);

    // به‌روزرسانی اطلاعات فایل
    file.filename = newFilename;
    file.path = newPath;
    file.mimetype = "image/webp";
    file.size = (await fs.stat(newPath)).size;

    return file;
};

export const convertToWebp = async (req, res, next) => {
    try {

        if (req.file) {
            await convertFile(req.file);
        }

        if (Array.isArray(req.files)) {
            await Promise.all(req.files.map(convertFile));
        }

        next();

    } catch (error) {
        next(error);
    }
};
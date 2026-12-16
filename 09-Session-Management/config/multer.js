import multer from "multer"

const storageConfig = multer.diskStorage({
  destination: "uploads",
  filename: (req, file, callBack) => {
    // callBack(error, fileName)
    callBack(null, file.fieldname + "_" + Date.now() + file.originalname);
  },
});

export default storageConfig
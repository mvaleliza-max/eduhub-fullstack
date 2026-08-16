const multer = require('multer');
const path = require('path');

// 1. Configurar dónde y cómo se guardarán los archivos en el servidor
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        // Carpeta donde se almacenarán los archivos subidos
        cb(null, path.join(__dirname, '../../public/uploads'));
    },
    filename: (req, file, cb) => {
        // Generar un nombre único para evitar que archivos con el mismo nombre se sobrescriban
        // Ejemplo: avatar-1722600000000-482910381.png
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        const fileExtension = path.extname(file.originalname);

        cb(null, `${file.fieldname}-${uniqueSuffix}${fileExtension}`);
    }
});

// 2. Filtro para validar qué tipo de archivos permitimos (Ej. imágenes y documentos PDF)
const fileFilter = (req, file, cb) => {
    // Expresión regular con extensiones permitidas
    const allowedExtensions = /jpeg|jpg|png|gif|pdf/;
    const allowedMimeTypes = /image\/jpeg|image\/png|image\/gif|application\/pdf/;

    const extName = allowedExtensions.test(path.extname(file.originalname).toLowerCase());
    const mimeType = allowedMimeTypes.test(file.mimetype);

    if (extName && mimeType) {
        return cb(null, true);
    } else {
        cb(new Error('Formato de archivo no permitido. Solo se aceptan imágenes (JPG, PNG, GIF) y PDFs.'));
    }
};

// 3. Crear la instancia de Multer con la configuración
const upload = multer({
    storage: storage,
    fileFilter: fileFilter,
    limits: {
        fileSize: 5 * 1024 * 1024 // Limite de peso: 5 Megabytes
    }
});

module.exports = upload;
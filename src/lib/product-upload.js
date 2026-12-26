import { Upload } from "tus-js-client";

const fileTypes = {
    jpg: "image/jpeg",
    jpeg: "image/jpeg",
    png: "image/png",
    webp: "image/webp",
    zip: "application/zip",
    pdf: "application/pdf",
};

export const getFileDescriptor = (file) => {
    const extension = file.name
        .split(".")
        .pop()
        .toLowerCase();

    if (!Object.hasOwn(fileTypes, extension)) {
        throw new Error(
            "Unsupported file format."
        );
    }

    return {
        name: file.name,
        contentType: fileTypes[extension],
        size: file.size,
    };
};

export const formatFileSize = (bytes) => {
    if (bytes < 1024) {
        return `${bytes} B`;
    }

    if (bytes < 1024 * 1024) {
        return `${(bytes / 1024).toFixed(1)} KB`;
    }

    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
};

export const uploadProductFile = ({
    file,
    ticket,
    endpoint,
    onProgress,
}) => {
    return new Promise((resolve, reject) => {
        const upload = new Upload(file, {
            endpoint,

            chunkSize: 6 * 1024 * 1024,

            retryDelays: [
                0,
                1000,
                3000,
                5000,
            ],

            uploadDataDuringCreation: true,

            storeFingerprintForResuming: false,

            removeFingerprintOnSuccess: true,

            headers: {
                "x-signature": ticket.token,
            },

            metadata: {
                bucketName: ticket.bucket,
                objectName: ticket.path,
                contentType: ticket.contentType,
                cacheControl: "3600",
            },

            onProgress: (uploadedBytes) => {
                onProgress?.(uploadedBytes);
            },

            onError: () => {
                reject(
                    new Error(
                        `Unable to upload ${file.name}. Please retry.`
                    )
                );
            },

            onSuccess: () => {
                resolve();
            },
        });

        upload.start();
    });
};
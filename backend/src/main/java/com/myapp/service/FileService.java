package com.myapp.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.net.MalformedURLException;
import java.nio.file.*;
import java.util.Comparator;
import java.util.Objects;
import java.util.UUID;
import java.util.stream.Stream;

@Service
public class FileService {

    private final Path uploadDir;

    public FileService(@Value("${file.upload-dir:uploads}") String uploadDir) {
        this.uploadDir = Paths.get(uploadDir).toAbsolutePath().normalize();
        try {
            Files.createDirectories(this.uploadDir);
        } catch (IOException e) {
            throw new RuntimeException("Không thể tạo thư mục uploads", e);
        }
    }


    public String upload(MultipartFile file, String entity, Long entityId, String type) {
        validate(file);

        String originalName = StringUtils.cleanPath(Objects.requireNonNull(file.getOriginalFilename()));
        String extension = getExtension(originalName);

        String uuid = UUID.randomUUID().toString(); // tránh trùng, khó dò đoán tên file khác, tránh lỗi kí tự
        String fileKey = Paths.get( // dùng Paths để tự thêm seperator
                entity,
                String.valueOf(entityId),
                type,
                uuid + (extension.isEmpty() ? "" : "." + extension)
        ).toString();

        try {
            Path target = resolveSafe(fileKey);
            Files.createDirectories(target.getParent());
            Files.copy(file.getInputStream(), target, StandardCopyOption.REPLACE_EXISTING);
            return fileKey;
        } catch (IOException e) {
            throw new RuntimeException("Upload file thất bại", e);
        }
    }


    public Resource load(String fileKey) {
        try {
            Path filePath = resolveSafe(fileKey);
            Resource resource = new UrlResource(filePath.toUri());

            if (!resource.exists()) {
                throw new RuntimeException("File không tồn tại");
            }

            return resource;
        } catch (MalformedURLException e) {
            throw new RuntimeException("Lỗi load file", e);
        }
    }


    public void deleteFile(String fileKey) {
        try {
            Path filePath = resolveSafe(fileKey);
            Files.deleteIfExists(filePath);
        } catch (IOException e) {
            throw new RuntimeException("Không thể xóa file", e);
        }
    }


    public void deleteParentFolder(String fileKey, int parentLevel) {
        try {
            Path target = resolveSafe(fileKey);

            for (int i = 0; i < parentLevel; i++) {
                target = target.getParent();
                if (target == null) {
                    throw new RuntimeException(
                            "Không tồn tại thư mục cha cấp " + parentLevel
                    );
                }
            }

            if (Files.exists(target)) {
                // try-with-resources sẽ tự động gọi close() cho stream
                try (Stream<Path> paths = Files.walk(target)) {
                    paths.sorted(Comparator.reverseOrder())
                            .forEach(path -> {
                                try {
                                    Files.deleteIfExists(path);
                                } catch (IOException e) {
                                    throw new RuntimeException(
                                            "Không thể xóa: " + path, e
                                    );
                                }
                            });
                }
            }
        } catch (IOException e) {
            throw new RuntimeException("Không thể xóa thư mục", e);
        }
    }

    /**
     * Convert fileKey → URL (dùng cho frontend)
     */
//    public String getFileUrl(String fileKey) {
//        return "/files/" + fileKey.replace("\\", "/");
//    }


    private Path resolveSafe(String fileKey) {
        Path resolved = uploadDir.resolve(fileKey).normalize(); // normalize để loại bỏ phần path nguy hiểm
        if (!resolved.startsWith(uploadDir)) {
            throw new RuntimeException("Invalid file path");
        }
        return resolved;
    }

    private void validate(MultipartFile file) {
        if (file.isEmpty()) {
            throw new RuntimeException("File rỗng");
        }
//        if (file.getSize() > 5 * 1024 * 1024) {
//            throw new RuntimeException("File quá lớn (max 5MB)");
//        }
        String contentType = file.getContentType();
        if (contentType == null ||
                !(contentType.startsWith("image/") ||
                        contentType.equals("application/pdf") ||
                        contentType.equals("application/vnd.openxmlformats-officedocument.spreadsheetml.sheet") // .xlsx
                )
        ) {
            throw new RuntimeException(">> Chỉ cho phép ảnh hoặc PDF");
        }
    }

    private String getExtension(String filename) {
        int dot = filename.lastIndexOf(".");
        return (dot == -1) ? "" : filename.substring(dot + 1);
    }
}

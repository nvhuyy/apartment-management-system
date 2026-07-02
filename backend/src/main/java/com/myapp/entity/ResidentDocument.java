package com.myapp.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "resident_documents")
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class ResidentDocument {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Enumerated(EnumType.STRING)
    private DocumentType docType;

    private String contentType;

    @Column(name = "file_key", nullable = false, length = 512)  // hỗ trợ đường dài quá dài
    private String fileKey;   // thay vì fileUrl (có domain nếu cloud) thì dùg fileKey để hiểu là lưu ở storage ("residents/5/CCCD/a8f3-uuid.jpg")
    private String fileName;    // để client hiển thị ("cccd_nguyen_van_a.jpg")

    @Column(updatable = false)  // ko thể update thủ công bằng code nhưg vẫn đc bằng sql
    @CreationTimestamp  // tự động gán giá trị thời gian khi entity được tạo lần đầu và không cập nhật lại ở các lần UPDATE sau
    private LocalDateTime uploadedAt;

    private Boolean verified;
//    private LocalDateTime expiredAt;

    @ManyToOne(fetch = FetchType.LAZY)
//    @JoinColumn(name = "resident_id")
    private Resident resident;
}

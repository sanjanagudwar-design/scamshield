package in.scamshield.reports;

import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ScamReportRepository extends JpaRepository<ScamReport, Long> {
    List<ScamReport> findAllByOrderByCreatedAtDesc(Pageable pageable);

    List<ScamReport> findByRiskLevelOrderByCreatedAtDesc(String riskLevel, Pageable pageable);
}

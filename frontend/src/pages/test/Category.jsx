 import React from "react";
import { Button, Typography } from "antd";
import LayoutContainer from "@/Layout/LayoutContainer";
import styles from "@/style/Test.module.css";
import { useNavigate } from "react-router-dom";

const { Title } = Typography;

const Category = () => {
  const navigate = useNavigate();

  // Hàm điều hướng chung, chỉ cần truyền ID bài test vào
  const handleStartTest = (testId) => {
    navigate(`/test/${testId}`);
  };

  return (
    <LayoutContainer>
      <div className={styles.testContainer}>
        <Title level={2} className={styles.pageTitle}>
          Chọn bài test
        </Title>

        <div className={styles.testList}>
          {/* PHQ-9 (ID = 1) */}
          <div className={styles.testBox}>
            <Title level={3}>PHQ-9</Title>
            <p>Sàng lọc trầm cảm (9 câu hỏi).</p>
            {/* ... giữ nguyên các thẻ ul/li ... */}
            <Button type="primary" onClick={() => handleStartTest(1)}>
              Bắt đầu
            </Button>
          </div>

          {/* DASS-21 (ID = 2) */}
          <div className={styles.testBox}>
            <Title level={3}>DASS-21</Title>
            <p>Đánh giá Stress - Lo âu - Trầm cảm (21 câu hỏi).</p>
            {/* ... giữ nguyên các thẻ ul/li ... */}
            <Button type="primary" onClick={() => handleStartTest(2)}>
              Bắt đầu
            </Button>
          </div>
        </div>
      </div>
    </LayoutContainer>
  );
};

export default Category;
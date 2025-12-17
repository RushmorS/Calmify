import React, { useState, useEffect } from "react";
import { Radio, Button, Typography, Progress, Skeleton, message } from "antd";
import LayoutContainer from "@/Layout/LayoutContainer";
import styles from "@/style/Test.module.css";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../services/api"; 

const { Title } = Typography;

const TestPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [testData, setTestData] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);

  // 1. Gọi API lấy đề thi
  useEffect(() => {
    const fetchTest = async () => {
      try {
        const res = await api.get(`/tests/${id}`);
        setTestData(res.data);
      } catch (error) {
        console.error(error);
        message.error("Không thể tải bài test!");
      } finally {
        setLoading(false);
      }
    };
    fetchTest();
  }, [id]);

  const handleSelectOption = (e) => {
    const currentQuestion = testData.questions[currentIndex];
    setAnswers({
      ...answers,
      [currentQuestion.id]: e.target.value,
    });
  };

  // --- ĐÂY LÀ HÀM QUAN TRỌNG NHẤT BẠN CẦN SỬA ---
  const handleNext = async () => {
    if (currentIndex < testData.questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      try {
        message.loading({ content: "Đang xử lý...", key: "submit" });

        // [QUAN TRỌNG] Chuyển đổi Object {1:3} thành Array [{questionId:1, score:3}]
        const formattedAnswers = Object.entries(answers).map(
          ([questionId, score]) => ({
            questionId: Number(questionId),
            score: Number(score),
          })
        );

        // Payload chuẩn bị gửi
        const payload = {
          testCode: testData.testCode, 
          answers: formattedAnswers, // <--- PHẢI LÀ MẢNG (ARRAY)
        };

        // Log kiểm tra: Nếu Console không hiện chữ "📤 Payload gửi đi" nghĩa là code chưa nhận
        console.log("📤 Payload gửi đi:", payload);
        
        // Gửi API
        const res = await api.post("/tests/submit", payload);

        message.success({ content: "Nộp bài thành công!", key: "submit" });
        
        // Chuyển hướng
        if(res.data && res.data.data && res.data.data.resultId) {
             navigate(`/result/${res.data.data.resultId}`);
        }

      } catch (error) {
        console.error("❌ Lỗi submit:", error);
        message.error("Lỗi khi nộp bài: " + (error.response?.data?.message || "Lỗi server"));
      }
    }
  };
  // ------------------------------------------------

  const handleBack = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    } else {
      navigate(-1);
    }
  };

  if (loading) return <LayoutContainer><Skeleton active /></LayoutContainer>;
  if (!testData) return <LayoutContainer><p>Không tìm thấy bài test.</p></LayoutContainer>;

  const currentQuestion = testData.questions[currentIndex];
  const totalQuestions = testData.questions.length;
  const percent = Math.round(((currentIndex + 1) / totalQuestions) * 100);

  return (
    <LayoutContainer>
      <div className={styles.testContainer}>
        <Title level={2} className={styles.title}>{testData.testName}</Title>
        <div className={styles.progressWrapper}>
          <Progress percent={percent} showInfo={false} strokeColor="#1890ff" />
        </div>

        <p className={styles.questionText} style={{ fontSize: '18px', margin: '20px 0' }}>
          {currentQuestion.questionText}
        </p>

        <Radio.Group
          onChange={handleSelectOption}
          value={answers[currentQuestion.id]}
          className={styles.radioGroup}
          style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}
        >
          {currentQuestion.options.map((opt) => (
            <Radio key={opt.id} value={opt.score} style={{ fontSize: '16px' }}>
              {opt.optionText}
            </Radio>
          ))}
        </Radio.Group>

        <div className={styles.buttonGroup} style={{ marginTop: '30px', display: 'flex', justifyContent: 'space-between' }}>
          <Button className={styles.backButton} onClick={handleBack}>{currentIndex === 0 ? "Thoát" : "Quay lại"}</Button>
          <Button type="primary" className={styles.submitButton} onClick={handleNext} disabled={answers[currentQuestion.id] === undefined}>
            {currentIndex === totalQuestions - 1 ? "Nộp bài" : "Câu tiếp theo"}
          </Button>
        </div>
      </div>
    </LayoutContainer>
  );
};

export default TestPage;
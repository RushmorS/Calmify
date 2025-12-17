import React, { useEffect, useState } from "react";
import { Typography, Spin, Button } from "antd";
// [THAY ĐỔI 1]: Dùng LayoutContainer thay vì PageLayout
import LayoutContainer from "@/Layout/LayoutContainer"; 
import styles from "@/style/Page.module.css";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../services/api";

const { Title } = Typography;

const ResultPHQ9 = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResult = async () => {
      try {
        const res = await api.get(`/tests/result/${id}`);
        setResult(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchResult();
  }, [id]);

  if (loading) return <LayoutContainer><Spin size="large" style={{ display: "block", margin: "100px auto" }} /></LayoutContainer>;
  
  if (!result) return (
    <LayoutContainer>
        <p style={{ textAlign: "center", marginTop: 50 }}>Không tìm thấy kết quả</p>
    </LayoutContainer>
  );

  return (
    // [THAY ĐỔI 2]: Bao bọc nội dung bằng LayoutContainer (Có Sidebar & Header)
    <LayoutContainer>
      <div style={{ maxWidth: "800px", margin: "0 auto", padding: "20px" }}>
        
        <Title level={2} style={{ textAlign: "center", marginBottom: 30, color: "#2c3e50" }}>
            Kết quả Đánh giá (PHQ-9)
        </Title>

        <div style={{ 
            background: "#fff", 
            padding: "40px", 
            borderRadius: "16px", 
            boxShadow: "0 4px 20px rgba(0,0,0,0.08)" 
        }}>
            <div style={{ textAlign: "center", marginBottom: "30px", borderBottom: "1px solid #eee", paddingBottom: "20px" }}>
                <h3 style={{ margin: 0, color: "#7f8c8d", fontSize: "16px", textTransform: "uppercase", letterSpacing: "1px" }}>Tổng điểm của bạn</h3>
                <h1 style={{ fontSize: "64px", color: "#1890ff", margin: "10px 0", fontWeight: "700" }}>{result.totalScore}</h1>
            </div>

            <div>
                <div style={{ display: "flex", alignItems: "baseline", marginBottom: "15px" }}>
                    <span style={{ fontSize: "18px", color: "#34495e", minWidth: "100px" }}>Mức độ:</span> 
                    <span style={{ 
                        fontSize: "20px",
                        color: result.level === "Severe" || result.level === "Moderately Severe" ? "#e74c3c" : 
                               result.level === "Moderate" ? "#f39c12" : "#27ae60",
                        fontWeight: "bold",
                        background: result.level === "Severe" || result.level === "Moderately Severe" ? "#fdedec" : 
                                    result.level === "Moderate" ? "#fef9e7" : "#eafaf1",
                        padding: "4px 12px",
                        borderRadius: "20px"
                    }}>
                        {result.level}
                    </span>
                </div>
                
                <div style={{ display: "flex", marginBottom: "25px" }}>
                     <span style={{ fontSize: "18px", color: "#34495e", minWidth: "100px" }}>Chi tiết:</span>
                     <span style={{ fontSize: "16px", fontStyle: "italic", color: "#555" }}>"{result.description}"</span>
                </div>
            </div>
            
            <div style={{ 
                marginTop: "30px", 
                background: "#f0f7ff", 
                padding: "20px", 
                borderRadius: "12px", 
                borderLeft: "5px solid #1890ff" 
            }}>
                <p style={{ margin: "0 0 10px 0", fontWeight: "bold", color: "#0050b3", fontSize: "16px" }}>
                    💡 Lời khuyên dành cho bạn:
                </p>
                <p style={{ margin: 0, color: "#333", lineHeight: "1.6" }}>{result.advice}</p>
            </div>
        </div>
        
        <div style={{ textAlign: "center", marginTop: 40, display: "flex", justifyContent: "center", gap: "15px" }}>
            <Button size="large" onClick={() => navigate("/test/1")}>Làm lại bài test</Button>
            <Button type="primary" size="large" onClick={() => navigate("/home")}>Về trang chủ</Button>
        </div>

      </div>
    </LayoutContainer>
  );
};

export default ResultPHQ9;
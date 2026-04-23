import { Typography, Row, Col, Button, Empty } from "antd";
import { useParams, useNavigate } from "react-router-dom";
import { examsData, coursesData, examDataMap } from "../data/mockData";
import { Clock, FileText, ArrowLeft, PlayCircle } from "lucide-react";
import { motion } from "framer-motion";

const { Title, Text } = Typography;
const formatMinutes = (seconds: number) => Math.ceil(seconds / 60);
const getTotalQuestions = (examId: string) =>
  examDataMap[examId]?.questions.length ?? 0;

export default function ExamList() {
  const { courseId } = useParams();
  const navigate = useNavigate();

  // Find course title
  let courseTitle = "";
  coursesData.forEach((cat) => {
    const found = cat.subCourses.find((c) => c.id === courseId);
    if (found) courseTitle = found.title;
  });

  const exams = examsData[courseId as keyof typeof examsData] || [];

  return (
    <div className="w-full bg-slate-50 py-16 px-6 md:px-16 min-h-screen">
      <div className="max-w-5xl mx-auto">
        <Button
          type="text"
          icon={<ArrowLeft size={20} />}
          className="mb-8 text-slate-500 hover:text-blue-600 flex items-center font-medium"
          onClick={() => navigate("/courses")}
        >
          Quay lại danh sách khóa học
        </Button>

        <div className="mb-12">
          <Title level={1} className="text-4xl font-bold text-slate-800 mb-4">
            {courseTitle}
          </Title>
          <div className="w-24 h-1 bg-blue-600 rounded-full mb-6" />
          <Text className="text-lg text-slate-600">
            Danh sách các đề luyện thi dành cho khóa học này.
          </Text>
        </div>

        {exams.length === 0 ? (
          <div className="bg-white p-16 rounded-3xl shadow-sm border border-slate-100 text-center">
            <Empty description="Chưa có đề thi nào cho khóa học này." />
          </div>
        ) : (
          <Row gutter={[24, 24]}>
            {exams.map((exam, idx) => {
              const totalQuestions = getTotalQuestions(exam.id);

              return (
                <Col xs={24} key={exam.id}>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="bg-white rounded-2xl p-6 md:p-8 shadow-sm hover:shadow-md transition-shadow border border-slate-100 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 group"
                  >
                    <div className="flex items-start gap-6">
                      <div className="bg-blue-50 p-4 rounded-2xl text-blue-600">
                        <FileText size={32} />
                      </div>

                      <div>
                        <h3 className="text-2xl font-bold text-slate-800 mb-3">
                          {exam.title}
                        </h3>

                        <div className="flex flex-wrap items-center gap-6 text-slate-500 font-medium">
                          <div className="flex items-center gap-2">
                            <Clock size={18} className="text-blue-500" />
                            <span>{formatMinutes(exam.timeLimit)} phút</span>
                          </div>

                          <div className="flex items-center gap-2">
                            <FileText size={18} className="text-blue-500" />
                            <span>{totalQuestions} câu hỏi</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <Button
                      type="primary"
                      size="large"
                      className="w-full md:w-auto bg-blue-600 hover:bg-blue-500 h-14 px-8 text-lg rounded-xl border-none shadow-lg shadow-blue-600/20"
                      onClick={() => navigate(`/exam/${exam.id}?start=true`)}
                      disabled={totalQuestions === 0}
                    >
                      Làm bài ngay <PlayCircle className="ml-2 w-5 h-5" />
                    </Button>
                  </motion.div>
                </Col>
              );
            })}
          </Row>
        )}
      </div>
    </div>
  );
}

import { Typography, Row, Col, Card, Button } from 'antd';
import { coursesData } from '../data/mockData';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { PlayCircle, BookOpen } from 'lucide-react';

const { Title, Text } = Typography;

export default function Courses() {
  const navigate = useNavigate();

  return (
    <div className="w-full bg-slate-50 py-16 px-6 md:px-16 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <Title level={1} className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">Khóa Học Của Chúng Tôi</Title>
          <div className="w-24 h-1 bg-blue-600 mx-auto rounded-full mb-6"></div>
          <Text className="text-lg text-slate-600 max-w-2xl mx-auto block">
            Lựa chọn khóa học phù hợp để bắt đầu hành trình chinh phục tri thức cùng Kata Edu.
          </Text>
        </div>

        {coursesData.map((category, index) => (
          <div key={category.id} className="mb-20">
            <div className="flex items-center gap-4 mb-10">
              <div className="bg-blue-100 p-3 rounded-2xl text-blue-600">
                <BookOpen size={32} />
              </div>
              <Title level={2} className="text-3xl font-bold text-slate-800 m-0">{category.title}</Title>
            </div>
            
            <Row gutter={[32, 32]}>
              {category.subCourses.map((course) => (
                <Col xs={24} sm={12} lg={8} key={course.id}>
                  <motion.div
                    whileHover={{ y: -10 }}
                    className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 h-full flex flex-col group"
                  >
                    <div className="relative h-56 overflow-hidden">
                      <img 
                        src={course.image} 
                        alt={course.title} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                        referrerPolicy="no-referrer" 
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                    <div className="p-8 flex-1 flex flex-col">
                      <h3 className="text-2xl font-bold text-slate-800 mb-4 line-clamp-2">{course.title}</h3>
                      <p className="text-slate-500 mb-8 flex-1">Chương trình học được thiết kế khoa học, bám sát thực tế và nhu cầu của học sinh.</p>
                      <Button 
                        type="primary" 
                        className="w-full bg-blue-50 h-14 text-blue-600 font-semibold text-lg rounded-xl hover:bg-blue-600 hover:text-white transition-colors border-none shadow-none flex items-center justify-center"
                        onClick={() => navigate(`/courses/${course.id}`)}
                      >
                        Vào học <PlayCircle className="ml-2 w-5 h-5" />
                      </Button>
                    </div>
                  </motion.div>
                </Col>
              ))}
            </Row>
          </div>
        ))}
      </div>
    </div>
  );
}

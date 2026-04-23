import { Carousel, Typography, Row, Col, Card, Button } from "antd";
import { motion } from "framer-motion";
import { teachersData, coursesData } from "../data/mockData";
import {
  BookOpen,
  Target,
  Users,
  Building,
  ArrowRight,
  PlayCircle,
} from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { useEffect, useMemo } from "react";

const { Title, Paragraph, Text } = Typography;

export default function Home() {
  const navigate = useNavigate();

  const slideModules = import.meta.glob(
    "/src/assets/autoslides/*.{png,jpg,jpeg}",
    {
      eager: true,
    },
  );

  // Với Vite, khi eager=true, mỗi module có default export là URL build ra
  const slideUrls = useMemo(() => {
    // slideModules là object: { path: Module }
    // Module.default chính là URL ảnh
    return (
      Object.values(slideModules)
        // @ts-ignore - cho TS yên tâm nếu cần
        .map((m: any) => m.default)
        // (tuỳ chọn) sort theo tên file cho ổn định
        .sort()
    );
  }, [slideModules]);

  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const scrollTo = params.get("scrollTo");
    if (scrollTo) {
      const element = document.getElementById(scrollTo);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth" });
        }, 100);
      }
    }
  }, [location]);

  return (
    <div className="w-full bg-slate-50">
      {/* Hero Slideshow */}

      <section className="relative w-full h-[600px] overflow-hidden">
        <Carousel autoplay effect="fade" className="h-full">
          {slideUrls.map((url, idx) => (
            <div key={url} className="h-[600px] relative">
              <img
                src={url}
                alt={`Slide ${idx + 1}`}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-transparent flex items-center">
                <div className="max-w-7xl mx-auto px-6 md:px-16 w-full">
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-2xl text-white"
                  >
                    <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                      Học Tập Sáng Tạo <br />
                      <span className="text-blue-400">Tương Lai Rạng Rỡ</span>
                    </h1>
                    <p className="text-xl mb-8 text-slate-200">
                      Kata Edu đồng hành cùng học sinh Việt Nam trên con đường
                      chinh phục tri thức, phát triển toàn diện kỹ năng.
                    </p>
                    <Button
                      type="primary"
                      size="large"
                      className="bg-blue-600 hover:bg-blue-500 h-14 px-8 text-lg rounded-full border-none shadow-lg shadow-blue-600/30"
                      onClick={() => navigate("/courses")}
                    >
                      Khám phá khóa học
                    </Button>
                  </motion.div>
                </div>
              </div>
            </div>
          ))}
        </Carousel>
      </section>

      {/* About Us - Tầm nhìn & Sứ mệnh */}
      <section id="about" className="py-24 px-6 md:px-16 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <Title level={2} className="text-4xl font-bold text-slate-800 mb-4">
            Về Kata Edu
          </Title>
          <div className="w-24 h-1 bg-blue-600 mx-auto rounded-full"></div>
        </div>

        <Row gutter={[48, 48]} className="items-center">
          <Col xs={24} md={12}>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative rounded-3xl overflow-hidden shadow-2xl"
            >
              <img
                src="https://picsum.photos/seed/about/800/600"
                alt="About Kata Edu"
                className="w-full h-auto"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-blue-600/10"></div>
              <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-sm p-6 rounded-2xl shadow-xl max-w-xs">
                <div className="flex items-center gap-4 mb-2">
                  <div className="bg-blue-100 p-3 rounded-full text-blue-600">
                    <Target size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-800">Tầm nhìn</h3>
                </div>
                <p className="text-slate-600">
                  Trở thành hệ thống giáo dục hàng đầu Việt Nam.
                </p>
              </div>
            </motion.div>
          </Col>
          <Col xs={24} md={12}>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Title level={3} className="text-3xl text-slate-800 mb-6">
                Sứ mệnh của chúng tôi
              </Title>
              <Paragraph className="text-lg text-slate-600 leading-relaxed mb-8">
                Tại Kata Edu, chúng tôi tin rằng mỗi học sinh đều có một tiềm
                năng vô hạn. Sứ mệnh của chúng tôi là khơi dậy niềm đam mê học
                tập, cung cấp môi trường giáo dục tiên tiến và đội ngũ giáo viên
                tận tâm để giúp các em phát triển toàn diện cả về trí tuệ lẫn
                nhân cách.
              </Paragraph>
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                  <Users className="text-blue-500 mb-4 w-8 h-8" />
                  <h4 className="text-xl font-bold text-slate-800 mb-2">
                    10,000+
                  </h4>
                  <p className="text-slate-500">Học viên tin tưởng</p>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                  <BookOpen className="text-blue-500 mb-4 w-8 h-8" />
                  <h4 className="text-xl font-bold text-slate-800 mb-2">50+</h4>
                  <p className="text-slate-500">Khóa học đa dạng</p>
                </div>
              </div>
            </motion.div>
          </Col>
        </Row>
      </section>

      {/* Khóa Luyện Thi (Main Container) */}
      <section className="py-24 bg-blue-50 px-6 md:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-12">
            <div>
              <Title
                level={2}
                className="text-4xl font-bold text-slate-800 mb-4"
              >
                Khóa Luyện Thi Nổi Bật
              </Title>
              <div className="w-24 h-1 bg-blue-600 rounded-full mb-4"></div>
              <Text className="text-lg text-slate-600">
                Các khóa học được thiết kế chuyên biệt giúp học sinh đạt điểm
                cao.
              </Text>
            </div>
            <Button
              type="link"
              className="text-blue-600 font-medium text-lg hidden md:flex items-center"
              onClick={() => navigate("/courses")}
            >
              Xem tất cả <ArrowRight className="ml-1 w-5 h-5" />
            </Button>
          </div>

          <Row gutter={[32, 32]}>
            {coursesData
              .map((category) =>
                category.subCourses.slice(0, 2).map((course, idx) => (
                  <Col xs={24} sm={12} lg={8} key={course.id}>
                    <motion.div
                      whileHover={{ y: -10 }}
                      className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-slate-100 h-full flex flex-col"
                    >
                      <div className="relative h-56 overflow-hidden group">
                        <img
                          src={course.image}
                          alt={course.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-1 rounded-full text-sm font-bold text-blue-600 shadow-sm">
                          {category.title}
                        </div>
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-300"></div>
                      </div>
                      <div className="p-8 flex-1 flex flex-col">
                        <h3 className="text-2xl font-bold text-slate-800 mb-4 line-clamp-2">
                          {course.title}
                        </h3>
                        <p className="text-slate-500 mb-6 flex-1">
                          Khóa học luyện thi chuyên sâu, bám sát cấu trúc đề thi
                          mới nhất.
                        </p>
                        <Button
                          type="primary"
                          className="w-full bg-blue-50 h-12 text-blue-600 font-semibold rounded-xl hover:bg-blue-600 hover:text-white transition-colors border-none shadow-none"
                          onClick={() => navigate(`/courses/${course.id}`)}
                        >
                          Bắt đầu học <PlayCircle className="ml-2 w-5 h-5" />
                        </Button>
                      </div>
                    </motion.div>
                  </Col>
                )),
              )
              .flat()
              .slice(0, 6)}
          </Row>
        </div>
      </section>

      {/* Teachers */}
      <section id="teachers" className="py-24 px-6 md:px-16 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <Title level={2} className="text-4xl font-bold text-slate-800 mb-4">
            Đội Ngũ Giáo Viên
          </Title>
          <div className="w-24 h-1 bg-blue-600 mx-auto rounded-full mb-4"></div>
          <Text className="text-lg text-slate-600 max-w-2xl mx-auto block">
            Những người thầy, người cô tâm huyết, giàu kinh nghiệm, luôn đồng
            hành cùng sự phát triển của học sinh.
          </Text>
        </div>

        <Row gutter={[32, 32]}>
          {teachersData.map((teacher, index) => (
            <Col xs={24} sm={12} lg={6} key={teacher.id}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-3xl p-6 text-center shadow-sm hover:shadow-xl transition-shadow border border-slate-100 group"
              >
                <div className="w-40 h-40 mx-auto rounded-full overflow-hidden mb-6 border-4 border-blue-50 group-hover:border-blue-100 transition-colors">
                  <img
                    src={teacher.image}
                    alt={teacher.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-1">
                  {teacher.name}
                </h3>
                <p className="text-blue-600 font-medium mb-3">
                  {teacher.subject}
                </p>
                <p className="text-slate-500 text-sm">{teacher.desc}</p>
              </motion.div>
            </Col>
          ))}
        </Row>
      </section>

      {/* Facilities & Activities */}
      <section className="py-24 bg-slate-50 px-6 md:px-16">
        <div className="max-w-7xl mx-auto">
          <Row gutter={[48, 48]} className="items-center">
            <Col xs={24} md={12}>
              <Title
                level={2}
                className="!text-4xl !font-bold !text-slate-800 mb-6"
              >
                Cơ Sở Vật Chất &amp; Hoạt Động
              </Title>

              <div className="w-24 h-1 bg-blue-500 rounded-full mb-8"></div>

              <Paragraph className="text-lg text-slate-600 leading-relaxed mb-8">
                Môi trường học tập hiện đại, khang trang cùng các hoạt động
                ngoại khóa phong phú giúp học sinh phát triển kỹ năng mềm, giải
                tỏa căng thẳng sau những giờ học tập.
              </Paragraph>

              <ul className="space-y-4 mb-8">
                {[
                  "Phòng học tiêu chuẩn quốc tế",
                  "Thư viện sách phong phú",
                  "Khu vực tự học yên tĩnh",
                  "Hoạt động dã ngoại hàng tháng",
                ].map((item, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-3 text-slate-700"
                  >
                    <div className="bg-blue-100 text-blue-600 p-1.5 rounded-full">
                      <Building size={16} />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
            </Col>

            <Col xs={24} md={12}>
              <div className="grid grid-cols-2 gap-4">
                <img
                  src="https://picsum.photos/seed/fac1/400/400"
                  alt="Facility 1"
                  className="rounded-2xl w-full h-48 object-cover shadow-lg"
                  referrerPolicy="no-referrer"
                />
                <img
                  src="https://picsum.photos/seed/fac2/400/400"
                  alt="Facility 2"
                  className="rounded-2xl w-full h-48 object-cover shadow-lg mt-8"
                  referrerPolicy="no-referrer"
                />
                <img
                  src="https://picsum.photos/seed/fac3/400/400"
                  alt="Facility 3"
                  className="rounded-2xl w-full h-48 object-cover shadow-lg"
                  referrerPolicy="no-referrer"
                />
                <img
                  src="https://picsum.photos/seed/fac4/400/400"
                  alt="Facility 4"
                  className="rounded-2xl w-full h-48 object-cover shadow-lg mt-8"
                  referrerPolicy="no-referrer"
                />
              </div>
            </Col>
          </Row>
        </div>
      </section>
    </div>
  );
}

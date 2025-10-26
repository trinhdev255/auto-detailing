"use client";

import { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'vi' | 'en';

interface Translations {
  nav: {
    services: string;
    gallery: string;
    about: string;
    contact: string;
    bookNow: string;
    tagline: string;
  };
  hero: {
    title1: string;
    title2: string;
    subtitle: string;
    description: string;
    bookAppointment: string;
    viewServices: string;
  };
  services: {
    title: string;
    subtitle: string;
    learnMore: string;
    items: {
      exterior: { title: string; description: string; price: string; };
      interior: { title: string; description: string; price: string; };
      ceramic: { title: string; description: string; price: string; };
      paint: { title: string; description: string; price: string; };
    };
  };
  gallery: {
    title: string;
    subtitle: string;
    clickToView: string;
    items: string[];
  };
  about: {
    title: string;
    subtitle: string;
    heading: string;
    ceoName: string;
    ceoTitle: string;
    paragraph1: string;
    paragraph2: string;
    paragraph3: string;
    stats: {
      years: string;
      cars: string;
      satisfied: string;
    };
  };
  booking: {
    title: string;
    subtitle: string;
    name: string;
    phone: string;
    service: string;
    selectService: string;
    bookNow: string;
    info: string;
    namePlaceholder: string;
    phonePlaceholder: string;
    successMessage: string;
  };
}

const translations: Record<Language, Translations> = {
  vi: {
    nav: {
      services: 'Dịch Vụ',
      gallery: 'Thư Viện',
      about: 'Giới Thiệu',
      contact: 'Liên Hệ',
      bookNow: 'Đặt Lịch',
      tagline: 'Chăm Sóc Xe Cao Cấp',
    },
    hero: {
      title1: 'Chăm Sóc Xe',
      title2: 'Cao Cấp',
      subtitle: 'Biến Xe Của Bạn Thành Tác Phẩm Nghệ Thuật',
      description: 'Trải nghiệm dịch vụ chăm sóc xe chuyên nghiệp, mang đến vẻ đẹp thực sự cho chiếc xe của bạn. Từ phủ ceramic đến hiệu chỉnh sơn, chúng tôi mang đến sự hoàn hảo.',
      bookAppointment: 'Đặt Lịch Hẹn',
      viewServices: 'Xem Dịch Vụ',
    },
    services: {
      title: 'Dịch Vụ Của Chúng Tôi',
      subtitle: 'Dịch vụ chăm sóc xe chuyên nghiệp được thiết kế để mang lại vẻ đẹp tốt nhất cho xe của bạn',
      learnMore: 'Tìm Hiểu Thêm',
      items: {
        exterior: {
          title: 'Chăm Sóc Ngoại Thất',
          description: 'Rửa xe hoàn chỉnh, xử lý đất sét, đánh bóng và bảo vệ bằng sáp cao cấp để tạo độ bóng tuyệt đẹp.',
          price: '3.500.000đ - 7.000.000đ',
        },
        interior: {
          title: 'Chăm Sóc Nội Thất',
          description: 'Vệ sinh sâu thảm, ghế, táp-lô và tất cả bề mặt nội thất bằng sản phẩm cao cấp.',
          price: '2.800.000đ - 5.800.000đ',
        },
        ceramic: {
          title: 'Phủ Ceramic',
          description: 'Phủ ceramic chuyên nghiệp cho độ bảo vệ lâu dài và độ bóng đáng kinh ngạc.',
          price: '11.500.000đ - 28.000.000đ',
        },
        paint: {
          title: 'Hiệu Chỉnh Sơn',
          description: 'Loại bỏ vết xoáy, vết xước và khuyết điểm để khôi phục sơn xe như mới.',
          price: '7.000.000đ - 18.500.000đ',
        },
      },
    },
    gallery: {
      title: 'Công Trình Của Chúng Tôi',
      subtitle: 'Xem một số dự án chăm sóc xe gần đây của chúng tôi',
      clickToView: 'Nhấn để xem toàn màn hình',
      items: [
        'Sedan Sang Trọng',
        'SUV Phủ Ceramic',
        'Xe Thể Thao Đánh Bóng',
        'Vệ Sinh Nội Thất Sâu',
        'Hiệu Chỉnh Sơn',
        'Hoàn Thiện Sáp Cao Cấp',
      ],
    },
    about: {
      title: 'Giới Thiệu',
      subtitle: 'Tận tâm với sự xuất sắc trong chăm sóc xe từ ngày đầu tiên',
      heading: 'Đam Mê Gặp Gỡ Hoàn Hảo',
      ceoName: 'Nguyễn Văn A',
      ceoTitle: 'Nhà Sáng Lập & Giám Đốc Điều Hành',
      paragraph1: 'Chào mừng đến với dịch vụ chăm sóc xe cao cấp của chúng tôi. Với hơn 15 năm kinh nghiệm trong ngành ô tô, tôi thành lập công ty này với sứ mệnh đơn giản: cung cấp dịch vụ chăm sóc xe chất lượng cao nhất, đối xử với mỗi chiếc xe như một kiệt tác.',
      paragraph2: 'Đội ngũ chuyên gia được chứng nhận của chúng tôi chỉ sử dụng các sản phẩm tốt nhất và kỹ thuật tiên tiến nhất để đảm bảo xe của bạn nhận được sự chăm sóc xứng đáng. Từ xe hàng ngày đến siêu xe sang trọng, chúng tôi tiếp cận mỗi dự án với cùng mức độ tận tâm và chú ý đến từng chi tiết.',
      paragraph3: 'Chúng tôi tin rằng xe của bạn không chỉ là phương tiện di chuyển—nó là một khoản đầu tư, một niềm đam mê và sự phản ánh con người bạn. Đó là lý do tại sao chúng tôi cam kết mang lại kết quả vượt quá mong đợi của bạn mỗi lần.',
      stats: {
        years: 'Năm',
        cars: 'Xe Đã Chăm Sóc',
        satisfied: 'Hài Lòng',
      },
    },
    booking: {
      title: 'Đặt Lịch Dịch Vụ',
      subtitle: 'Điền vào biểu mẫu bên dưới và chúng tôi sẽ liên hệ với bạn sớm nhất',
      name: 'Họ và Tên *',
      phone: 'Số Điện Thoại *',
      service: 'Chọn Dịch Vụ *',
      selectService: 'Chọn một dịch vụ...',
      bookNow: 'Đặt Lịch Ngay',
      info: 'Chúng tôi sẽ liên hệ với bạn trong vòng 24 giờ để xác nhận lịch hẹn',
      namePlaceholder: 'Nhập họ và tên của bạn',
      phonePlaceholder: '(012) 345-6789',
      successMessage: 'Cảm ơn bạn! Chúng tôi sẽ liên hệ với bạn sớm.',
    },
  },
  en: {
    nav: {
      services: 'Services',
      gallery: 'Gallery',
      about: 'About',
      contact: 'Contact',
      bookNow: 'Book Now',
      tagline: 'Premium Car Care',
    },
    hero: {
      title1: 'Premium Auto',
      title2: 'Detailing',
      subtitle: 'Transform Your Vehicle Into a Work of Art',
      description: 'Experience professional-grade detailing services that bring out the true beauty of your vehicle. From ceramic coating to paint correction, we deliver excellence.',
      bookAppointment: 'Book Appointment',
      viewServices: 'View Services',
    },
    services: {
      title: 'Our Services',
      subtitle: 'Professional detailing services tailored to bring out the best in your vehicle',
      learnMore: 'Learn More',
      items: {
        exterior: {
          title: 'Exterior Detailing',
          description: 'Complete exterior wash, clay bar treatment, polish, and premium wax protection for a stunning shine.',
          price: '$150 - $300',
        },
        interior: {
          title: 'Interior Detailing',
          description: 'Deep cleaning of carpets, seats, dashboard, and all interior surfaces with premium products.',
          price: '$120 - $250',
        },
        ceramic: {
          title: 'Ceramic Coating',
          description: 'Professional-grade ceramic coating for long-lasting protection and incredible gloss finish.',
          price: '$500 - $1,200',
        },
        paint: {
          title: 'Paint Correction',
          description: 'Remove swirl marks, scratches, and imperfections to restore your paint to showroom condition.',
          price: '$300 - $800',
        },
      },
    },
    gallery: {
      title: 'Our Work',
      subtitle: 'Take a look at some of our recent detailing projects',
      clickToView: 'Click to view fullscreen',
      items: [
        'Luxury Sedan Detail',
        'SUV Ceramic Coating',
        'Sports Car Polish',
        'Interior Deep Clean',
        'Paint Correction',
        'Premium Wax Finish',
      ],
    },
    about: {
      title: 'About Us',
      subtitle: 'Dedicated to excellence in auto detailing since day one',
      heading: 'Passion Meets Perfection',
      ceoName: 'John Smith',
      ceoTitle: 'Founder & CEO',
      paragraph1: 'Welcome to our premium auto detailing service. With over 15 years of experience in the automotive industry, I founded this company with a simple mission: to provide the highest quality detailing services that treat every vehicle as a masterpiece.',
      paragraph2: 'Our team of certified professionals uses only the finest products and cutting-edge techniques to ensure your vehicle receives the care it deserves. From everyday cars to exotic supercars, we approach each project with the same level of dedication and attention to detail.',
      paragraph3: 'We believe that your vehicle is more than just transportation—it\'s an investment, a passion, and a reflection of who you are. That\'s why we\'re committed to delivering results that exceed your expectations every single time.',
      stats: {
        years: 'Years',
        cars: 'Cars Detailed',
        satisfied: 'Satisfied',
      },
    },
    booking: {
      title: 'Book Your Service',
      subtitle: 'Fill out the form below and we\'ll get back to you shortly',
      name: 'Full Name *',
      phone: 'Phone Number *',
      service: 'Select Service *',
      selectService: 'Choose a service...',
      bookNow: 'Book Now',
      info: 'We\'ll contact you within 24 hours to confirm your appointment',
      namePlaceholder: 'Enter your full name',
      phonePlaceholder: '(123) 456-7890',
      successMessage: 'Thank you! We\'ll contact you soon.',
    },
  },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('vi'); // Default to Vietnamese

  const value = {
    language,
    setLanguage,
    t: translations[language],
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}

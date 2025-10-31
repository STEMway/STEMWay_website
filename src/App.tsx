import { useState } from 'react';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { AboutPage } from './components/AboutPage';
import { CoursesPage } from './components/CoursesPage';
import { JourneyPage } from './components/JourneyPage';
import { ContactPage } from './components/ContactPage';
import { Course1Page } from './components/Course1Page';
import { Course2Page } from './components/Course2Page';
import { Course3Page } from './components/Course3Page';
import { Course4Page } from './components/Course4Page';
import { Course5Page } from './components/Course5Page';
import { Course6Page } from './components/Course6Page';
import { TermsPage } from './components/TermsPage';
import { PrivacyPage } from './components/PrivacyPage';
import { RefundPage } from './components/RefundPage';
import { ShippingPage } from './components/ShippingPage';
import { Footer } from './components/Footer';
import { CursorFollower } from './components/CursorFollower';
import { PageTransition, FloatingShapes } from './components/PageTransition';
import { FloatingEmojis } from './components/ConfettiEffect';

type PageType = 'home' | 'about' | 'courses' | 'journey' | 'contact' | 'course-1' | 'course-2' | 'course-3' | 'course-4' | 'course-5' | 'course-6' | 'course-7' | 'course-8' | 'course-9' | 'course-10' | 'course-11' | 'course-12' | 'terms' | 'privacy' | 'refund' | 'shipping';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('home');
  const [pageData, setPageData] = useState<any>(null);

  const handleNavigate = (page: string, data?: any) => {
    setCurrentPage(page as PageType);
    setPageData(data || null);
    // Scroll to top when navigating
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={handleNavigate} />;
      case 'about':
        return <AboutPage />;
      case 'courses':
        return <CoursesPage onNavigate={handleNavigate} />;
      case 'journey':
        return <JourneyPage />;
      case 'contact':
        return <ContactPage preSelectedCourse={pageData?.courseTitle} />;
      case 'course-1':
        return <Course1Page onNavigate={handleNavigate} />;
      case 'course-2':
        return <Course2Page onNavigate={handleNavigate} />;
      case 'course-3':
        return <Course3Page onNavigate={handleNavigate} />;
      case 'course-4':
        return <Course4Page onNavigate={handleNavigate} />;
      case 'course-5':
        return <Course5Page onNavigate={handleNavigate} />;
      case 'course-6':
        return <Course6Page onNavigate={handleNavigate} />;
      case 'course-7':
      case 'course-8':
      case 'course-9':
      case 'course-10':
      case 'course-11':
      case 'course-12':
        // For courses 5-12, redirect to course 1 as placeholder
        // TODO: Create individual pages for these courses
        return <Course1Page onNavigate={handleNavigate} />;
      case 'terms':
        return <TermsPage onNavigate={handleNavigate} />;
      case 'privacy':
        return <PrivacyPage onNavigate={handleNavigate} />;
      case 'refund':
        return <RefundPage onNavigate={handleNavigate} />;
      case 'shipping':
        return <ShippingPage onNavigate={handleNavigate} />;
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white relative">
      {/* Fun cursor follower effect */}
      <CursorFollower />
      
      {/* Floating background shapes */}
      <FloatingShapes />
      
      {/* Floating emojis in background */}
      <FloatingEmojis />
      
      <div className="relative z-10">
        <Header 
          currentPage={currentPage.startsWith('course-') ? 'courses' : currentPage} 
          onNavigate={handleNavigate} 
        />
        <main className="flex-1">
          <PageTransition pageKey={currentPage}>
            {renderCurrentPage()}
          </PageTransition>
        </main>
        <Footer onNavigate={handleNavigate} />
      </div>
    </div>
  );
}
import CareersBanner from '@/components/career/Banner';
import CareerForm from '@/components/career/CareerForm';
import IgniteCareerCard from '@/components/career/IgniteCareerCard';
import SEO from "@/components/SEO";
import JsonLd from "@/components/JsonLd";
import { pageSchemas } from "@/data/pageSchemas";
import LazySection from "@/components/LazySection";
// 1. ACCEPT the headerHeight prop
const act = ({ headerHeight }) => {

  return (
    <>
      <JsonLd schema={pageSchemas["career"]} />
      <SEO title="Tutor Jobs in Dubai | Careers at Ignite Training Institute"
        url="https://ignitetraininginstitute.com/career"
        description="Apply for tutor jobs in Dubai at Ignite Training Institute. Teach students in a flexible, supportive environment and send your details through our career form." />
      {/* 2. RENDER THE SCHEMA COMPONENT, passing the combined array */}

      <div className='overflow-hidden innerpage page-content-padding'>
        <section data-scroll-section>
          <CareersBanner />
        </section>

        <LazySection>
          <section data-scroll-section>
            <IgniteCareerCard />
          </section>
        </LazySection>

        <LazySection>
          <section data-scroll-section>
            <CareerForm />
          </section>
        </LazySection>
      </div>
    </>
  );
};

export default act;
import { ServicePageTemplate } from '../components/services/ServicePageTemplate';
import { SERVICES_DATA } from '../data/servicesData';

export function AcRepairPage() {
  const service = SERVICES_DATA.find((s) => s.id === 'ac');
  return (
    <ServicePageTemplate
      service={service}
      defaultBookingService="AC Repair & Service (Split / Window)"
    />
  );
}

import { ServicePageTemplate } from '../components/services/ServicePageTemplate';
import { SERVICES_DATA } from '../data/servicesData';

export function DeepFreezerRepairPage() {
  const service = SERVICES_DATA.find((s) => s.id === 'freezer');
  return (
    <ServicePageTemplate
      service={service}
      defaultBookingService="Commercial Deep Freezer Repair"
    />
  );
}

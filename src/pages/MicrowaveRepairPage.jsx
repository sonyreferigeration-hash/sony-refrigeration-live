import { ServicePageTemplate } from '../components/services/ServicePageTemplate';
import { SERVICES_DATA } from '../data/servicesData';

export function MicrowaveRepairPage() {
  const service = SERVICES_DATA.find((s) => s.id === 'microwave');
  return (
    <ServicePageTemplate
      service={service}
      defaultBookingService="Microwave Oven Repair"
    />
  );
}

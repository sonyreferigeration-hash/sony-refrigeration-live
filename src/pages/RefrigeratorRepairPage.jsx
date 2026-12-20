import { ServicePageTemplate } from '../components/services/ServicePageTemplate';
import { SERVICES_DATA } from '../data/servicesData';

export function RefrigeratorRepairPage() {
  const service = SERVICES_DATA.find((s) => s.id === 'fridge');
  return (
    <ServicePageTemplate
      service={service}
      defaultBookingService="Refrigerator Repair (Single / Double Door)"
    />
  );
}

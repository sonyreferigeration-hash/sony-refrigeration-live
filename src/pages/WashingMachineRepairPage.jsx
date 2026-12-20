import { ServicePageTemplate } from '../components/services/ServicePageTemplate';
import { SERVICES_DATA } from '../data/servicesData';

export function WashingMachineRepairPage() {
  const service = SERVICES_DATA.find((s) => s.id === 'washing');
  return (
    <ServicePageTemplate
      service={service}
      defaultBookingService="Washing Machine Repair (Front / Top Load)"
    />
  );
}

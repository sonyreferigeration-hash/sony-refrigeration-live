import { useSeo } from '../../hooks/useSeo';

export function SeoHead({ title, description, keywords, canonicalPath, schema }) {
  useSeo({ title, description, keywords, canonicalPath, schema });
  return null;
}

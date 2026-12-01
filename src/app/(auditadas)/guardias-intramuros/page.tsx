import Landing from '../_components/Landing';
import { VARIANTS } from '../_lib/content';
import { metaFor } from '../_lib/meta';

const variant = VARIANTS.intramuros;

export const metadata = metaFor(variant);

export default function Page() {
  return <Landing variant={variant} />;
}

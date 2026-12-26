import { applications } from '../data/applications.js';
import { asset } from '../utils/asset.js';

export default function ApplicationGrid({ level: Heading = 'h3' }) {
  return (
    <ul className="mosaic">
      {applications.map((a) => (
        <li key={a.id}>
          <img src={asset(a.image)} alt={a.alt} loading="lazy" width="600" height="400" />
          <Heading>{a.title}</Heading>
          <p>{a.text}</p>
        </li>
      ))}
    </ul>
  );
}

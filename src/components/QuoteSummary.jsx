import { formatArea, formatFCFA, ON_QUOTE } from '../utils/format.js';

const Row = ({ label, montant, children }) => <div><dt>{label}</dt><dd className={montant ? 'montant' : undefined}>{children}</dd></div>;

export default function QuoteSummary({ quote, surface, wasteRate, rows = [] }) {
  return (
    <dl className="summary">
      {rows.map(([label, value]) => <Row key={label} label={label}>{value}</Row>)}
      {surface?.openings > 0 && (
        <>
          <Row montant label="Surface des murs">{formatArea(surface.gross)}</Row>
          <Row montant label="Ouvertures déduites">{formatArea(surface.openings)}</Row>
        </>
      )}
      <Row montant label="Surface nette">{formatArea(quote.netArea)}</Row>
      <Row montant label={`Quantité, avec ${Math.round(wasteRate * 1000) / 10} % de marge de découpe`}>{formatArea(quote.quantity)}</Row>
      <Row montant label="Prix au m²">{formatFCFA(quote.unitPrice)}</Row>
      {quote.productTotal !== null && <Row montant label="Prix des pierres">{formatFCFA(quote.productTotal)}</Row>}
      {quote.fees.map((fee) => (
        <Row key={fee.id} montant label={fee.description ? `${fee.label} : ${fee.description}` : fee.label}>
          {fee.amount === null ? 'Sur devis' : formatFCFA(fee.amount)}
        </Row>
      ))}
      <div className="total">
        <dt>Montant estimatif{quote.total !== null && quote.hasUnknownFees && ', hors frais sur devis'}</dt>
        <dd className="montant">{quote.total === null ? ON_QUOTE : formatFCFA(quote.total)}</dd>
      </div>
    </dl>
  );
}

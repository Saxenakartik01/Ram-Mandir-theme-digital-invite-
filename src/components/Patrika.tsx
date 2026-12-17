import { assetUrl } from '../utils/assetUrl';

export default function Patrika() {
  return (
    <div className="patrika-copy" id="patrika">
      <div className="patrika-ganesh">
        <p className="devotional">॥ श्री गणेशाय नमः ॥</p>
        <img src={assetUrl('images/ganesh.avif')} alt="Lord Ganesha" decoding="async" />
        <p className="sanskrit">वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ।<br />निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥</p>
      </div>
      <p className="eyebrow">With The Heavenly Blessings From</p>
      <p>Late Shri. Rajmani Pathak &amp; Smt. Ambika Pathak</p>
      <p>S/o. Shri. Rajmani Pathak &amp; Smt. Ambika Pathak</p>
      <p className="invite-message">With immense joy and happiness,<br />the Pathak Family invites you and your family to celebrate the wedding of their beloved son</p>
      <h2>Rohan</h2>
      <p>G/S/o. Shri. Rajmani Pathak &amp; Smt. Ambika Pathak</p>
      <p>S/o. Shri. Rajmani Pathak &amp; Smt. Ambika Pathak</p>
      <span className="with-text">with</span>
      <h2>Sapna</h2>
      <p>G/S/o. Shri. Rajmani Pathak &amp; Smt. Ambika Pathak</p>
      <p>S/o. Shri. Rajmani Pathak &amp; Smt. Ambika Pathak</p>
    </div>
  );
}

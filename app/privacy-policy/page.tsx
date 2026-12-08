import type { Metadata } from 'next';
import { privacyPolicyLastUpdated, privacyPolicySections } from '@/data/privacyPolicy';

export const metadata: Metadata = { title: 'গোপনীয়তা নীতি' };

export default function PrivacyPolicyPage() {
  return (
    <div className="info-page policy-page">
      <span className="eyebrow"><span className="eyebrow-line" />আইনি নীতিমালা</span>
      <h1>গোপনীয়তা নীতি</h1>
      <p className="info-page-lead bangla">Your Academy আপনার কোন ব্যক্তিগত তথ্য সংগ্রহ করে, কেন সংগ্রহ করে, কার সঙ্গে ভাগ করে এবং এ বিষয়ে আপনার কী কী অধিকার রয়েছে—এই নীতিতে তা ব্যাখ্যা করা হয়েছে।</p>
      <div className="policy-updated">সর্বশেষ হালনাগাদ: <strong>{privacyPolicyLastUpdated}</strong></div>
      <div className="policy-layout">
        <nav className="policy-toc" aria-label="এই পাতার বিষয়বস্তু">
          <span className="eyebrow">এই পাতার বিষয়বস্তু</span>
          {privacyPolicySections.map((section) => (
            <a href={`#policy-${section.id}`} key={section.id}>
              <span>{String(section.id).padStart(2, '0')}</span>{section.title.replace(/^\d+\.?/, '').trim()}
            </a>
          ))}
        </nav>
        <article className="policy-body bangla">
          {privacyPolicySections.map((section) => (
            <section className="policy-section" id={`policy-${section.id}`} key={section.id}>
              <span className="eyebrow">ধারা {String(section.id).padStart(2, '0')}</span>
              <h2>{section.title}</h2>
              {section.blocks.map((block, index) => {
                if (block.type === 'paragraph') return <p key={index}>{block.text}</p>;
                if (block.type === 'subheading') return <h3 className="policy-subheading" key={index}>{block.text}</h3>;
                if (block.type === 'list') {
                  return <ul key={index}>{block.items.map((item) => <li key={item}>{item}</li>)}</ul>;
                }
                return (
                  <div className="policy-table-wrap" key={index}>
                    <table className="policy-cookie-table">
                      <thead><tr><th>নাম</th><th>ধরন</th><th>ব্যবহারের উদ্দেশ্য</th><th>মেয়াদ</th></tr></thead>
                      <tbody>{block.rows.map((row) => <tr key={row[0]}>{row.map((cell) => <td key={cell}>{cell}</td>)}</tr>)}</tbody>
                    </table>
                  </div>
                );
              })}
            </section>
          ))}
        </article>
      </div>
    </div>
  );
}

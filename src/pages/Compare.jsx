import { useMemo, useState } from 'react';
import { PageTransition } from '../components/common/PageTransition';
import { EmptyState } from '../components/ui/EmptyState';
import { Seo } from '../components/ui/Seo';
import { fragrances } from '../data/fragrances';
import { formatPrice } from '../utils/formatters';

const rows = [
  ['Brand', 'brand'],
  ['Price', 'price'],
  ['Family', 'family'],
  ['Season', 'season'],
  ['Occasion', 'occasion'],
  ['Longevity', 'longevity'],
  ['Sillage', 'sillage'],
  ['Top Notes', 'topNotes'],
  ['Heart Notes', 'middleNotes'],
  ['Base Notes', 'baseNotes'],
];

export default function Compare() {
  const [selected, setSelected] = useState(fragrances.slice(0, 3).map((product) => product.id));
  const selectedProducts = useMemo(() => selected.map((id) => fragrances.find((product) => product.id === id)).filter(Boolean), [selected]);

  const handleSelect = (index, id) => {
    setSelected((current) => current.map((value, itemIndex) => (itemIndex === index ? id : value)));
  };

  return (
    <PageTransition>
      <Seo title="Compare Fragrances - AURÉLIA" description="Compare luxury fragrances by notes, season, performance, and price." />
      <section className="bg-cream pb-12 pt-32 dark:bg-black">
        <div className="aurelia-container">
          <p className="text-xs font-semibold uppercase tracking-[0.34em] text-gold">Compare</p>
          <h1 className="mt-5 font-display text-6xl text-ink dark:text-white">Fragrance Comparison</h1>
          <p className="mt-4 max-w-2xl text-base leading-8 text-ink/62 dark:text-white/66">
            Compare up to three perfumes by notes, mood, performance, season, and price.
          </p>
        </div>
      </section>
      <section className="py-12">
        <div className="aurelia-container">
          {!selectedProducts.length ? (
            <EmptyState title="Nothing selected" message="Choose fragrances to compare." />
          ) : (
            <div className="overflow-auto rounded-md border border-ink/10 bg-white dark:border-white/10 dark:bg-white/5">
              <table className="min-w-[760px] w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-ink/10 dark:border-white/10">
                    <th className="w-44 p-5 text-xs uppercase tracking-[0.22em] text-gold">Fragrance</th>
                    {selectedProducts.map((product, index) => (
                      <th key={index} className="p-5">
                        <select
                          value={product.id}
                          onChange={(event) => handleSelect(index, event.target.value)}
                          className="h-11 w-full rounded-md border border-ink/12 bg-white px-3 text-sm text-ink outline-none focus:border-gold dark:border-white/12 dark:bg-ink dark:text-white"
                        >
                          {fragrances.map((item) => (
                            <option key={item.id} value={item.id}>{item.name}</option>
                          ))}
                        </select>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-ink/10 dark:border-white/10">
                    <td className="p-5 text-sm font-semibold text-ink dark:text-white">Bottle</td>
                    {selectedProducts.map((product) => (
                      <td key={product.id} className="p-5">
                        <img src={product.image} alt={`${product.name} bottle`} className="h-48 w-36 rounded-md object-cover" />
                      </td>
                    ))}
                  </tr>
                  {rows.map(([label, key]) => (
                    <tr key={key} className="border-b border-ink/10 last:border-none dark:border-white/10">
                      <td className="p-5 text-sm font-semibold text-ink dark:text-white">{label}</td>
                      {selectedProducts.map((product) => (
                        <td key={product.id} className="p-5 text-sm leading-7 text-ink/66 dark:text-white/68">
                          {key === 'price'
                            ? formatPrice(product.price, product.currency)
                            : Array.isArray(product[key])
                              ? product[key].join(', ')
                              : product[key]}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>
    </PageTransition>
  );
}

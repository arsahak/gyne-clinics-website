/** "Your options, side by side" table. Only this blog uses it. */
const options = [
  {
    option: "Reassurance and practical measures",
    involves:
      "Well-fitting, breathable underwear; emollients to reduce friction; avoiding harsh soaps and perfumed products; loose clothing for exercise",
    goodFor:
      "Most women, especially where symptoms are mild or intermittent",
    limitations: 
      "Does not change the anatomy; symptoms may persist if tissue is genuinely enlarged",
  },
  {
    option: "Labial augmentation with hyaluronic acid filler",
    involves:
      "Small volumes of medical-grade filler injected under local anaesthetic cream, usually into the labia majora, to restore volume or improve symmetry",
    goodFor:
      "Wanting more fullness, or evening out asymmetry, without surgery",
    limitations: (
      <>
        Temporary (typically months, not permanent) and reversible; it{" "}
        <strong className="font-bold text-gray-900">cannot reduce</strong> large
        labia minora
      </>
    ),
  },
  {
    option: "Surgical labial reduction",
    involves:
      "Excision of excess tissue under local anaesthetic with or without sedation, or general anaesthetic; day case",
    goodFor:
      "Documented physical symptoms, or appearance concerns where non-surgical options will not help",
    limitations: 
      "Requires a few weeks of recovery; carries surgical risks; irreversible",
  },
];

const cell = "block md:table-cell px-5 py-3 md:py-4 align-top leading-relaxed";
const mobileLabel =
  "md:hidden block text-xs font-bold uppercase tracking-wider text-secondary mb-1";

// Rows become stacked cards on small screens
const OptionsTable = () => (
  <div className="md:rounded-2xl md:border md:border-gray-200 md:overflow-hidden">
    <table className="block md:table w-full text-left text-gray-700">
      <thead className="hidden md:table-header-group bg-primary text-white">
        <tr>
          {["Option", "What it involves", "Good for", "Limitations"].map(
            (heading) => (
              <th key={heading} scope="col" className="px-5 py-4 font-bold">
                {heading}
              </th>
            ),
          )}
        </tr>
      </thead>
      <tbody className="block md:table-row-group space-y-4 md:space-y-0">
        {options.map((row) => (
          <tr
            key={row.option}
            className="block md:table-row rounded-2xl border border-gray-200 md:border-0 md:border-t md:first:border-t-0 md:even:bg-primary/5 overflow-hidden"
          >
            <th
              scope="row"
              className="block md:table-cell px-5 py-4 align-top font-bold text-primary bg-primary/5 md:bg-transparent md:w-1/5"
            >
              {row.option}
            </th>
            <td className={cell}>
              <span className={mobileLabel}>What it involves</span>
              {row.involves}
            </td>
            <td className={cell}>
              <span className={mobileLabel}>Good for</span>
              {row.goodFor}
            </td>
            <td className={cell}>
              <span className={mobileLabel}>Limitations</span>
              {row.limitations}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default OptionsTable;

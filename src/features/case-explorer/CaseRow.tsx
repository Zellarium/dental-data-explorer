import { memo } from "react";
import { Link } from "react-router-dom";

import type { DentalCase } from "../../types/dental-case";
import { getModalityCount } from "../../utils/case-utils";

interface CaseRowProps {
  item: DentalCase;
  search: string;
  index: number;
}

/** Отображает мемоизированную строку клинического случая. */
const CaseRow = memo(function CaseRow({ item, search, index }: CaseRowProps) {
  const modalityCount = getModalityCount(item);
  const diagnosisText = item.diagnosis.join(", ");
  const complaintText = item.chiefComplaint ?? "Нет данных";

  return (
    <tr className="case-data-row" aria-rowindex={index + 2}>
      <td>
        <Link
          className="case-link"
          to={{
            pathname: `/cases/${item.id}`,
            search,
          }}
        >
          {item.id}
        </Link>
      </td>

      <td>{item.patientId}</td>
      <td>{item.checkupDate}</td>

      <td title={diagnosisText}>{diagnosisText}</td>

      <td title={complaintText}>{complaintText}</td>

      <td>{item.photographs.length}</td>
      <td>{item.radiographs.length}</td>
      <td>{item.split}</td>

      <td>
        <span
          className={
            modalityCount === 3
              ? "modality-count complete"
              : "modality-count incomplete"
          }
        >
          {modalityCount}/3
        </span>
      </td>
    </tr>
  );
});

export default CaseRow;

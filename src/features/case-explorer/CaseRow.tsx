import { Link } from "react-router-dom";

import type { DentalCase } from "../../types/dental-case";
import { getModalityCount } from "../../utils/case-utils";

interface CaseRowProps {
  item: DentalCase;
  search: string;
}

/** Отображает строку клинического случая. */
export default function CaseRow({ item, search }: CaseRowProps) {
  const modalityCount = getModalityCount(item);

  return (
    <tr>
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
      <td>{item.diagnosis.join(", ")}</td>

      <td>{item.chiefComplaint ?? "Нет данных"}</td>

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
}

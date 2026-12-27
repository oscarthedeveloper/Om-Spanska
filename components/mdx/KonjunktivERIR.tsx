'use client';

import {useState} from 'react';

export default function KonjunktivERIR() {
  const [isChecked, setIsChecked] = useState(true);

  return (
    <div className="table-switch">
      <div className="switch-container">
        <label className="switch">
          <input type="checkbox" role="switch" aria-label="Visa konjunktiv" checked={isChecked} onChange={() => setIsChecked(v => !v)} />
          <span className="slider"></span>
        </label>
        <span className="switch-label">{isChecked ? 'Konjunktiv' : 'Indikativ'}</span>
      </div>
      <div className="table-container">
        {isChecked ? (
          <table className="table-content konjunktiv">
<tbody>
<tr>
    <td rowSpan={3}> <b>Singular</b></td>
    <td> <b>1:a</b></td>
    <td> <i>yo</i></td>
    <th className="endingCell"> <span className="ending"> -a </span> </th>
    <td className="verbForm"> <i>coma</i> </td>
    <td className="verbForm"> <i>viva</i> </td>
</tr>
<tr>
<td> <b>2:a</b></td>
    <td> <i>tú</i></td>
    <th className="endingCell"> <span className="ending"> -as </span> </th>
    <td className="verbForm"> <i>comas</i> </td>
    <td className="verbForm"> <i>vivas</i> </td>
  </tr>
<tr>
<td> <b>3:e</b></td>
    <td> <i>él</i><br />
    <i>ella</i><br />
    <i>ello</i></td>
    <th className="endingCell"> <span className="ending"> -a </span></th>
    <td className="verbForm"> <i>coma</i> </td>
    <td className="verbForm"> <i>viva</i> </td>
</tr>
<tr>
    <td rowSpan={3}> <b>Plural</b></td>
    <td> <b>1:a</b></td>
    <td> <i>nosotros</i></td>
    <th className="endingCell"> <span className="ending"> -amos </span> </th>
    <td className="verbForm"> <i>comamos</i> </td>
    <td className="verbForm"> <i>vivamos</i> </td>
</tr>
<tr>
<td> <b>2:a</b></td>
    <td> <i>vosotros</i></td>
    <th className="endingCell"> <span className="ending"> -áis </span> </th>
    <td className="verbForm"> <i>comáis</i> </td>
    <td className="verbForm"> <i>viváis</i> </td>
  </tr>
<tr>
<td> <b>3:e</b></td>
    <td> <i>ellos</i></td>
    <th className="endingCell"> <span className="ending"> -an  </span> </th>
    <td className="verbForm"> <i>coman</i> </td>
    <td className="verbForm"> <i>vivan</i> </td>
</tr>
</tbody>
</table>  
        ) : (
          <table className="table-content indikativ">
<tbody>
<tr>
    <td rowSpan={3}> <b>Singular</b></td>
    <td> <b>1:a</b></td>
    <td> <i>yo</i></td>
    <th className="endingCell"> -<b>o</b> </th>
    <td className="verbForm"> <i>como</i> </td>
    <td className="verbForm"> <i>vivo</i> </td>
</tr>
<tr>
<td> <b>2:a</b></td>
    <td> <i>tú</i></td>
    <th className="endingCell"> -<b>es</b> </th>
    <td className="verbForm"> <i>comes</i> </td>
    <td className="verbForm"> <i>vives</i> </td>
  </tr>
<tr>
<td> <b>3:e</b></td>
    <td> <i>él</i><br />
    <i>ella</i><br />
    <i>ello</i></td>
    <th className="endingCell"> -<b>e</b></th>
    <td className="verbForm"> <i>come</i> </td>
    <td className="verbForm"> <i>vive</i> </td>
</tr>
<tr>
    <td rowSpan={3}> <b>Plural</b></td>
    <td> <b>1:a</b></td>
    <td> <i>nosotros</i></td>
    <th className="endingCell"> -<b>emos/imos</b> </th>
    <td className="verbForm"> <i>comemos</i> </td>
    <td className="verbForm"> <i>vivimos</i> </td>
</tr>
<tr>
<td> <b>2:a</b></td>
    <td> <i>vosotros</i></td>
    <th className="endingCell"> -<b>éis/ís</b> </th>
    <td className="verbForm"> <i>coméis</i> </td>
    <td className="verbForm"> <i>vivís</i> </td>
  </tr>
<tr>
<td> <b>3:e</b></td>
    <td> <i>ellos</i></td>
    <th className="endingCell"> -<b>en</b> </th>
    <td className="verbForm"> <i>comen</i> </td>
    <td className="verbForm"> <i>viven</i> </td>
</tr>
</tbody>
</table>  
        )}
      </div>
    </div>
  );
}

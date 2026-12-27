'use client';

import {useState} from 'react';

export default function KonjunktivIMPERIR() {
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
    <th className="endingCell"> <span className="ending"> -iera </span></th>
    <th className="endingCell"> <span className="ending"> -iese </span></th>
    <td className="verbForm"> <i>comiera</i> </td>
    <td className="verbForm"> <i>viviera</i> </td>
    <td className="verbForm"> <i>comiese</i> </td>
    <td className="verbForm"> <i>viviese</i> </td>
</tr>
<tr>
<td> <b>2:a</b></td>
    <td> <i>tú</i></td>
    <th className="endingCell"> <span className="ending"> -ieras </span></th>
    <th className="endingCell"> <span className="ending"> -ieses </span></th>
    <td className="verbForm"> <i>comieras</i> </td>
    <td className="verbForm"> <i>vivieras</i> </td>
    <td className="verbForm"> <i>comieses</i> </td>
    <td className="verbForm"> <i>vivieses</i> </td>
  </tr>
<tr>
<td> <b>3:e</b></td>
    <td> <i>él</i><br />
    <i>ella</i><br />
    <i>ello</i></td>
    <th className="endingCell"> <span className="ending"> -iera </span></th>
    <th className="endingCell"> <span className="ending"> -iese </span></th>
    <td className="verbForm"> <i>comiera</i> </td>
    <td className="verbForm"> <i>viviera</i> </td>
    <td className="verbForm"> <i>comiese</i> </td>
    <td className="verbForm"> <i>viviese</i> </td>
</tr>
<tr>
    <td rowSpan={3}> <b>Plural</b></td>
    <td> <b>1:a</b> </td>
    <td> <i>nosotros</i></td>
    <th className="endingCell"> <span className="ending"> -iéramos </span></th>
    <th className="endingCell"> <span className="ending"> -iésemos </span></th>
    <td className="verbForm"> <i>comiéramos</i> </td>
    <td className="verbForm"> <i>viviéramos</i> </td>
    <td className="verbForm"> <i>comiésemos</i> </td>
    <td className="verbForm"> <i>viviésemos</i> </td>
</tr>
<tr>
<td> <b>2:a</b> </td>
    <td> <i>vosotros</i></td>
    <th className="endingCell"> <span className="ending"> -ierais </span></th>
    <th className="endingCell"> <span className="ending"> -ieseis </span></th>
    <td className="verbForm"> <i>comierais</i> </td>
    <td className="verbForm"> <i>vivierais</i> </td>
    <td className="verbForm"> <i>comieseis</i> </td>
    <td className="verbForm"> <i>vivieseis</i> </td>
  </tr>
<tr>
<td> <b>3:e</b> </td>
    <td> <i>ellos</i></td>
    <th className="endingCell"> <span className="ending"> -ieran </span></th>
    <th className="endingCell"> <span className="ending"> -iesen </span></th>
    <td className="verbForm"> <i>comieran</i> </td>
    <td className="verbForm"> <i>vivieran</i> </td>
    <td className="verbForm"> <i>comiesen</i> </td>
    <td className="verbForm"> <i>viviesen</i> </td>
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
    <th className="endingCell"> <b>ía</b></th>
    <td className="verbForm"> <i>comía</i> </td>
    <td className="verbForm"> <i>vivía</i> </td>
</tr>
<tr>
<td> <b>2:a</b></td>
    <td> <i>tú</i></td>
    <th className="endingCell"> <b>ías</b></th>
    <td className="verbForm"> <i>comías</i> </td>
    <td className="verbForm"> <i>vivías</i> </td>
  </tr>
<tr>
<td> <b>3:e</b></td>
    <td> <i>él</i><br />
    <i>ella</i><br />
    <i>ello</i></td>
    <th className="endingCell"> <b>ía</b></th>
    <td className="verbForm"> <i>comía</i> </td>
    <td className="verbForm"> <i>vivía</i> </td>
</tr>
<tr>
    <td rowSpan={3}> <b>Plural</b></td>
    <td> <b>1:a</b> </td>
    <td> <i>nosotros</i></td>
    <th className="endingCell"> <b>íamos</b></th>
    <td className="verbForm"> <i>comíamos</i> </td>
    <td className="verbForm"> <i>vivíamos</i> </td>
</tr>
<tr>
<td> <b>2:a</b> </td>
    <td> <i>vosotros</i></td>
    <th className="endingCell"> <b>íais</b></th>
    <td className="verbForm"> <i>comíais</i> </td>
    <td className="verbForm"> <i>vivíais</i> </td>
  </tr>
<tr>
<td> <b>3:e</b> </td>
    <td> <i>ellos</i></td>
    <th className="endingCell"> <b>ían</b></th>
    <td className="verbForm"> <i>comían</i> </td>
    <td className="verbForm"> <i>vivían</i> </td>
</tr>
</tbody>
</table>  
        )}
      </div>
    </div>
  );
}

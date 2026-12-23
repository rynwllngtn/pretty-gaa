import { getOriginalHref, getOriginalText, queryAllOriginalDom, queryOriginalDom } from '@/core/dom.parser.ts';

export function getReportHeaderInfo() {
    return {
        originLabel: getOriginalText('#relatorio-cabecalho #ufrn a'),
        originHref: getOriginalHref('#relatorio-cabecalho #ufrn a'),
        issuedAt: getOriginalText('#relatorio-cabecalho .dataAtual'),
        goBack: () => window.history.back(),
        print: () => window.print(),
    };
}

export function getCourseGrades() {
    const table = queryOriginalDom('#relatorio .notas table.tabelaRelatorio');
    const headers = queryAllOriginalDom('thead tr:first-child th', table);
    const cells = queryAllOriginalDom('tbody tr:first-child td', table).map((td) => getOriginalText(td));

    return {
        courseTitle: getOriginalText('#relatorio > h3'),
        registration: cells[0] ?? '',
        studentName: cells[1] ?? '',
        columns: headers.slice(2).map((th, i) => {
            const value = cells[i + 2] ?? '';
            return {
                label: getOriginalText(th),
                value: value || '—',
                type: th.hasAttribute('colspan') ? 'unit' : 'summary',
                isEmpty: !value,
            };
        }),
    };
}
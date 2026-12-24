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

const allGradesColumnTypes = ['code', 'subject', 'unit', 'unit', 'unit', 'summary', 'summary', 'summary', 'summary'];

function pickAllGradesColumns(items: Element[]) {
    return items.slice(0, 5).concat(items.slice(-4));
}

export function getAllGrades() {
    const info = queryAllOriginalDom('#identificacao table tr').map((row) => ({
        label: getOriginalText('th', row).replace(/:$/, ''),
        value: getOriginalText('td', row),
    }));

    const semesters = queryAllOriginalDom('#relatorio .notas table.tabelaRelatorio').map((table) => ({
        period: getOriginalText('caption', table),
        headers: pickAllGradesColumns(queryAllOriginalDom('thead tr:first-child th', table)).map((th, i) => ({
            label: getOriginalText(th),
            type: allGradesColumnTypes[i] ?? 'summary',
        })),
        rows: queryAllOriginalDom('tbody tr', table).map((row) =>
            pickAllGradesColumns(queryAllOriginalDom('td', row)).map((td, i) => {
                const value = getOriginalText(td);
                return {
                    value: value || '—',
                    type: allGradesColumnTypes[i] ?? 'summary',
                    isEmpty: !value,
                };
            })
        ),
    }));

    return {
        title: getOriginalText('#relatorio > h3'),
        info,
        semesters,
    };
}
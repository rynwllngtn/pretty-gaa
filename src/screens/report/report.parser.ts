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

function getEnrollmentInfo() {
    return queryAllOriginalDom('#relatorio #identificacao tbody tr').flatMap((row) => {
        const cells = queryAllOriginalDom('td', row);
        const pairs = [];
        for (let i = 0; i < cells.length; i += 2) {
            pairs.push({
                label: getOriginalText(cells[i] ?? null).replace(/:$/, ''),
                value: getOriginalText(cells[i + 1] ?? null),
            });
        }
        return pairs;
    });
}

function getEnrollmentCourses() {
    return queryAllOriginalDom('#relatorio #matriculas tbody tr').map((row) => ({
        code: getOriginalText('.codigo', row),
        name: getOriginalText('.componente', row),
        teachers: getOriginalText('.docente', row),
        type: getOriginalText('.tipoComponente', row),
        location: getOriginalText('.local', row),
        classCode: getOriginalText('.turma', row),
        status: getOriginalText('.status', row),
        schedule: getOriginalText('.horario', row),
    }));
}

function getEnrollmentSchedule() {
    const rows = queryAllOriginalDom('#relatorio #horario tbody tr')
        .map((row) => queryAllOriginalDom('td', row).map((td) => getOriginalText(td)))
        .filter((cells) => cells.length > 1);

    const headers = rows[0] ?? [];
    const slots = rows
        .slice(1)
        .filter((cells) => cells.slice(1).some((value) => value !== '---'))
        .map((cells) =>
            cells.map((value, i) => ({
                value: value === '---' ? '—' : value,
                type: i === 0 ? 'time' : 'day',
                isEmpty: value === '---',
            }))
        );

    return { headers, slots };
}

export function getEnrollmentCertificate() {
    const coursesTable = queryOriginalDom('#relatorio #matriculas');
    const scheduleTable = queryOriginalDom('#relatorio #horario');
    const authSpans = queryAllOriginalDom('#relatorio #autenticacao p span');

    return {
        title: getOriginalText('#relatorio > h3'),
        info: getEnrollmentInfo(),
        coursesTitle: getOriginalText(coursesTable?.previousElementSibling ?? null),
        courseHeaders: queryAllOriginalDom('thead tr:first-child th', coursesTable).map((th) => getOriginalText(th)),
        courses: getEnrollmentCourses(),
        scheduleTitle: getOriginalText(scheduleTable?.previousElementSibling ?? null).replace(/:$/, ''),
        schedule: getEnrollmentSchedule(),
        auth: {
            title: getOriginalText('#relatorio #autenticacao h4'),
            text: getOriginalText('#relatorio #autenticacao p'),
            url: getOriginalText(authSpans[0] ?? null),
            code: getOriginalText(authSpans[1] ?? null),
        },
    };
}
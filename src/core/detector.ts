export enum Pages {
    unknown = 'unknown',
    login = 'login',
    portal = 'portal',
    virtualClass = 'virtualClass',
    report = 'report',
}

interface PagesInterface {
    page: Pages;
    matches: (doc: Document) => boolean;
}

export enum VirtualPages {
    unknown = 'unknown',
    home = 'home',
    attendance = 'attendance',
    participants = 'participants',
}

interface VirtualPagesInterface {
    page: VirtualPages;
    matches: (doc: ParentNode) => boolean;
}

export enum ReportPages {
    unknown = 'unknown',
    courseGrades = 'courseGrades',
    allGrades = 'allGrades',
    enrollment = 'enrollment',
}

interface ReportPagesInterface {
    page: ReportPages;
    matches: (doc: ParentNode) => boolean;
}

const PagesRegistry: PagesInterface[] = [
    {
        page: Pages.login,
        matches: doc => Boolean(doc.querySelector('input[name="user.login"]'))
    },
    {
        page: Pages.portal,
        matches: doc => Boolean(doc.getElementById('portal-docente'))
    },
    {
        page: Pages.virtualClass,
        matches: doc => Boolean(doc.getElementById('barraDireita') && detectVirtualPage(doc) !== VirtualPages.unknown)
    },
    {
        page: Pages.report,
        matches: doc => Boolean(doc.getElementById('relatorio') && detectReportPage(doc) !== ReportPages.unknown)
    }
]

export function detectPage(doc: Document = document): Pages {
    const pageFound = PagesRegistry.find(page => page.matches(doc));
    return pageFound ? pageFound.page : Pages.unknown;
}

const VirtualPagesRegistry: VirtualPagesInterface[] = [
    {
        page: VirtualPages.home,
        matches: root => Boolean(root.querySelector('#formAva')),
    },
    {
        page: VirtualPages.attendance,
        matches: root => Boolean(root.querySelector('#conteudo form[action*="FrequenciaAluno"]')),
    },
    {
        page: VirtualPages.participants,
        matches: root => Boolean(root.querySelector('#conteudo form[action*="participantes"]')),
    },
];

export function detectVirtualPage(doc: ParentNode | null = document): VirtualPages {
    if (!doc) return VirtualPages.unknown;
    const pageFound = VirtualPagesRegistry.find(page => page.matches(doc));
    return pageFound ? pageFound.page : VirtualPages.unknown;
}

const ReportPagesRegistry: ReportPagesInterface[] = [
    {
        page: ReportPages.courseGrades,
        matches: root => Boolean(root.querySelector('#relatorio .notas') && root.querySelector('#relatorio-cabecalho a[href*="/ava/"]'))
    },
    {
        page: ReportPages.allGrades,
        matches: root => Boolean(root.querySelector('#relatorio #identificacao') && root.querySelector('#relatorio .notas'))
    },
    {
        page: ReportPages.enrollment,
        matches: root => Boolean(root.querySelector('#relatorio #matriculas'))
    },
];

export function detectReportPage(doc: ParentNode | null = document): ReportPages {
    if (!doc) return ReportPages.unknown;
    const pageFound = ReportPagesRegistry.find(page => page.matches(doc));
    return pageFound ? pageFound.page : ReportPages.unknown;
}
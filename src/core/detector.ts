export enum Pages {
    unknown = 'unknown',
    login = 'login',
    portal = 'portal',
    virtualClass = 'virtualClass',
}

interface PagesInterface {
    page: Pages;
    matches: (doc: Document) => boolean;
}

export enum VirtualPages {
    unknown = 'unknown',
    home = 'home',
    attendance = 'attendance',
}

interface VirtualPagesInterface {
    page: VirtualPages;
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
];

export function detectVirtualPage(doc: ParentNode | null = document): VirtualPages {
    if (!doc) return VirtualPages.unknown;
    const pageFound = VirtualPagesRegistry.find(page => page.matches(doc));
    return pageFound ? pageFound.page : VirtualPages.unknown;
}
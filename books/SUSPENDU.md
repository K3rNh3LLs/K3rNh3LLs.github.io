# Vente et téléchargement suspendus

Depuis le 2026-12-22, aucun livre n'est vendu ni téléchargeable sur ce site, en attendant la
nouvelle édition (item FB-008 du ledger).

Tant que ce fichier existe, aucun script ne doit copier de PDF ou d'EPUB dans `books/`. Pour
lever la suspension : retirer ce fichier, remettre les livres, puis renseigner `epub_path` et
`stripe_epub_url` dans `i18n.js`.

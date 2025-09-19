import { Eye, Edit, Trash2 } from "lucide-react";
import {
  TableUI,
  TableColumn,
  TableAction,
  TableTranslations,
} from "compoui";

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

const users: User[] = [
  {
    id: 1,
    name: "Aymen Ben Salah",
    email: "aymen.bensalah@example.com",
    role: "Admin",
  },
  {
    id: 2,
    name: "Sana Trabelsi",
    email: "sana.trabelsi@example.com",
    role: "Editor",
  },
  {
    id: 3,
    name: "Mohamed Ali",
    email: "mohamed.ali@example.com",
    role: "Viewer",
  },
  {
    id: 4,
    name: "Rania Gharbi",
    email: "rania.gharbi@example.com",
    role: "Editor",
  },
  {
    id: 5,
    name: "Khalil Jaziri",
    email: "khalil.jaziri@example.com",
    role: "Viewer",
  },
  {
    id: 6,
    name: "Fatma Messaoudi",
    email: "fatma.messaoudi@example.com",
    role: "Admin",
  },
  {
    id: 7,
    name: "Omar Bouzid",
    email: "omar.bouzid@example.com",
    role: "Editor",
  },
  {
    id: 8,
    name: "Nour Ben Youssef",
    email: "nour.benyoussef@example.com",
    role: "Viewer",
  },
  {
    id: 9,
    name: "Walid Kacem",
    email: "walid.kacem@example.com",
    role: "Admin",
  },
  {
    id: 10,
    name: "Hanen Chikhaoui",
    email: "hanen.chikhaoui@example.com",
    role: "Editor",
  },
  {
    id: 11,
    name: "Youssef Guesmi",
    email: "youssef.guesmi@example.com",
    role: "Viewer",
  },
  {
    id: 12,
    name: "Meriem Ben Romdhane",
    email: "meriem.benromdhane@example.com",
    role: "Admin",
  },
  {
    id: 13,
    name: "Anis Hammami",
    email: "anis.hammami@example.com",
    role: "Editor",
  },
  {
    id: 14,
    name: "Syrine Khelifi",
    email: "syrine.khelifi@example.com",
    role: "Viewer",
  },
  {
    id: 15,
    name: "Fares Mahjoub",
    email: "fares.mahjoub@example.com",
    role: "Admin",
  },
  {
    id: 16,
    name: "Ons Ben Ahmed",
    email: "ons.benahmed@example.com",
    role: "Editor",
  },
  {
    id: 17,
    name: "Rached Dhouib",
    email: "rached.dhouib@example.com",
    role: "Viewer",
  },
  {
    id: 18,
    name: "Leila Sassi",
    email: "leila.sassi@example.com",
    role: "Admin",
  },
  {
    id: 19,
    name: "Slim Rekik",
    email: "slim.rekik@example.com",
    role: "Editor",
  },
  {
    id: 20,
    name: "Imen Maatoug",
    email: "imen.maatoug@example.com",
    role: "Viewer",
  },
];

const columns: TableColumn<User>[] = [
  { key: "id", label: "ID", sortable: true, width: "80px" },
  { key: "name", label: "Name", sortable: true },
  { key: "email", label: "Email", sortable: true },
  { key: "role", label: "Role", sortable: true },
];

const actions: TableAction<User>[] = [
  {
    label: "View",
    icon: <Eye size={16} />,
    onClick: (row) => alert(`Viewing ${row.name}`),
    color: "blue",
  },
  {
    label: "Edit",
    icon: <Edit size={16} />,
    onClick: (row) => alert(`Editing ${row.name}`),
    color: "green",
  },
  {
    label: "Delete",
    icon: <Trash2 size={16} />,
    onClick: (row) => alert(`Deleting ${row.name}`),
    color: "red",
  },
];

const frenchColumns: TableColumn<User>[] = [
  { key: "id", label: "ID", sortable: true, width: "80px" },
  { key: "name", label: "Nom", sortable: true },
  { key: "email", label: "Email", sortable: true },
  { key: "role", label: "Rôle", sortable: true },
];

const frenchActions: TableAction<User>[] = [
  {
    label: "Voir",
    icon: <Eye size={16} />,
    onClick: (row) => alert(`Voir ${row.name}`),
    color: "orange",
  },
  {
    label: "Modifier",
    icon: <Edit size={16} />,
    onClick: (row) => alert(`Modifier ${row.name}`),
    color: "fuchsia",
  },
  {
    label: "Supprimer",
    icon: <Trash2 size={16} />,
    onClick: (row) => alert(`Supprimer ${row.name}`),
    color: "zinc",
  },
];

const frenchTranslations: Partial<TableTranslations> = {
  title: "Gestion des Utilisateurs",
  create: "Créer",
  import: "Importer",
  export: "Exporter",
  refresh: "Rafraîchir",
  rowsPerPage: "Lignes par page:",
  total: "entrées au total",
  first: "Première",
  last: "Dernière",
  searchPlaceholder: "Rechercher dans toutes les colonnes...",
  loading: "Chargement...",
  noResults: "Aucun résultat trouvé",
  showing: (start, end, total) =>
    `Affichage de ${start} à ${end} sur ${total} résultats`,
};

export default function TableExample() {
  return (
    <>
      <h1 className="text-4xl font-bold text-gray-800 text-center mb-8 mt-10">
        Table component
      </h1>

      <div className="p-6">
        <h2 className="text-2xl font-semibold text-gray-700 mb-10 border-b p-4">
          English version
        </h2>
        <TableUI
          data={users}
          columns={columns}
          actions={actions}
          title="User Management"
          head
          pageSize={5}
          onRowClick={(row) => alert(`Row clicked: ${row.name}`)}
          onCreate={() => alert("Create new user")}
          onImport={() => alert("Import users")}
          onExport={() => alert("Export users")}
          onRefresh={() => alert("Refreshing data...")}
          createButtonColor="purple"
          importButtonColor="orange"
          exportButtonColor="green"
          refreshButtonColor="gray"
          paginationButtonColor="blue"
        />
      </div>
      <div className="p-6">
        <h2 className="text-2xl font-semibold text-gray-700 mb-10 border-b p-4">
          French version
        </h2>
        <TableUI
          data={users}
          columns={frenchColumns}
          actions={frenchActions}
          title="Gestion des Utilisateurs"
          head
          pageSize={5}
          onRowClick={(row) => alert(`Ligne cliquée: ${row.name}`)}
          onCreate={() => alert("Créer un utilisateur")}
          onImport={() => alert("Importer des utilisateurs")}
          onExport={() => alert("Exporter des utilisateurs")}
          onRefresh={() => alert("Rafraîchissement...")}
          translations={frenchTranslations}
          createButtonColor="fuchsia"
          importButtonColor="neutral"
          exportButtonColor="yellow"
          refreshButtonColor="white"
          paginationButtonColor="cyan"
        />
      </div>
    </>
  );
}

import {
    List,
    Datagrid,
    TextField,
    DateField,
    ShowButton,
    Show,
    SimpleShowLayout,
    EmailField,
    EditButton,
    Create,
    Edit,
    SimpleForm,
    TextInput,
    DateInput,
    ReferenceField,
    ReferenceInput,
    SelectInput,
    SearchInput,
    TopToolbar,
    FilterButton,
    CreateButton,
    ExportButton,
    BulkDeleteButton,
    BulkExportButton,
} from 'react-admin';

const invoiceFilters = [
    <SearchInput source="q" alwaysOn />,
];

const InvoiceListActions = () => (
    <TopToolbar>
        <FilterButton />
        <CreateButton />
        <ExportButton />
    </TopToolbar>
);

const InvoiceBulkActions = () => (
    <>
        <BulkExportButton />
        <BulkDeleteButton />
    </>
);

export const InvoiceList = () => (
    <List filters={invoiceFilters} actions={<InvoiceListActions />} sort={{ field: 'invoice_date', order: 'DESC' }}>
        <Datagrid bulkActionButtons={<InvoiceBulkActions />}>
            <TextField source="invoice_number" label="Invoice #" />
            <ReferenceField source="project_id" reference="project_price" link="show" label="Project">
                <TextField source="project_name" />
            </ReferenceField>
            <TextField source="client_name" label="Client" />
            <DateField source="invoice_date" label="Date" />
            <ShowButton />
            <EditButton />
        </Datagrid>
    </List>
);

export const InvoiceShow = () => (
    <Show>
        <SimpleShowLayout>
            <TextField source="id" />
            <TextField source="invoice_number" />
            <ReferenceField source="project_id" reference="project_price" link="show">
                <TextField source="project_name" />
            </ReferenceField>
            <TextField source="client_name" />
            <EmailField source="client_email" />
            <TextField source="client_location" />
            <DateField source="invoice_date" />
            <DateField source="created_at" />
            <DateField source="updated_at" />
        </SimpleShowLayout>
    </Show>
);

export const InvoiceCreate = () => (
    <Create>
        <SimpleForm>
            <TextInput source="invoice_number" required />
            <ReferenceInput source="project_id" reference="project_price">
                <SelectInput optionText="project_name" required />
            </ReferenceInput>
            <TextInput source="client_name" />
            <TextInput source="client_email" type="email" />
            <TextInput source="client_location" />
            <DateInput source="invoice_date" />
        </SimpleForm>
    </Create>
);

export const InvoiceEdit = () => (
    <Edit>
        <SimpleForm>
            <TextInput source="id" disabled />
            <TextInput source="invoice_number" required />
            <ReferenceField source="project_id" reference="project_price" link="show">
                <TextField source="project_name" />
            </ReferenceField>
            <TextInput source="client_name" />
            <TextInput source="client_email" type="email" />
            <TextInput source="client_location" />
            <DateInput source="invoice_date" />
        </SimpleForm>
    </Edit>
);

import {
    List,
    Datagrid,
    TextField,
    NumberField,
    DateField,
    ShowButton,
    Show,
    SimpleShowLayout,
    EditButton,
    Create,
    Edit,
    SimpleForm,
    TextInput,
    NumberInput,
    SelectInput,
    UrlField,
    ReferenceField,
    ReferenceInput,
    SearchInput,
    FilterButton,
    TopToolbar,
    CreateButton,
    ExportButton,
    BulkDeleteButton,
    BulkExportButton,
} from 'react-admin';

const projectFilters = [
    <SearchInput source="q" alwaysOn />,
    <SelectInput source="client_type" choices={[
        { id: 'startup', name: 'Startup' },
        { id: 'sme', name: 'SME' },
        { id: 'corporate', name: 'Corporate' },
        { id: 'ngo', name: 'NGO' },
        { id: 'government', name: 'Government' },
    ]} />,
    <SelectInput source="client_region" choices={[
        { id: 'cambodia', name: 'Cambodia' },
        { id: 'southeast_asia', name: 'Southeast Asia' },
        { id: 'global', name: 'Global' },
    ]} />,
];

const ProjectListActions = () => (
    <TopToolbar>
        <FilterButton />
        <CreateButton />
        <ExportButton />
    </TopToolbar>
);

const ProjectBulkActions = () => (
    <>
        <BulkExportButton />
        <BulkDeleteButton />
    </>
);

export const ProjectList = () => (
    <List filters={projectFilters} actions={<ProjectListActions />} sort={{ field: 'created_at', order: 'DESC' }}>
        <Datagrid bulkActionButtons={<ProjectBulkActions />}>
            <ReferenceField source="user_id" reference="users" link="show" label="User">
                <TextField source="email" />
            </ReferenceField>
            <TextField source="project_name" label="Project" />
            <TextField source="client_type" label="Client" />
            <NumberField source="calculated_rate" label="Rate" options={{ style: 'currency', currency: 'USD' }} />
            <DateField source="created_at" label="Created" />
            <ShowButton />
            <EditButton />
        </Datagrid>
    </List>
);

export const ProjectShow = () => (
    <Show>
        <SimpleShowLayout>
            <TextField source="id" />
            <ReferenceField source="user_id" reference="users" link="show">
                <TextField source="email" />
            </ReferenceField>
            <TextField source="project_name" />
            <TextField source="title" />
            <TextField source="description" />
            <UrlField source="project_pdf" />
            <NumberField source="duration" label="Duration (Days)" />
            <TextField source="difficulty" />
            <TextField source="licensing" />
            <TextField source="usage_rights" />
            <TextField source="client_type" />
            <TextField source="client_region" />
            <NumberField source="calculated_rate" options={{ style: 'currency', currency: 'USD' }} />
            <TextField source="result" />
            <DateField source="created_at" showTime />
            <DateField source="updated_at" showTime />
        </SimpleShowLayout>
    </Show>
);

export const ProjectCreate = () => (
    <Create>
        <SimpleForm>
            <ReferenceInput source="user_id" reference="users">
                <SelectInput optionText="email" required />
            </ReferenceInput>
            <TextInput source="project_name" required />
            <TextInput source="title" />
            <TextInput source="description" multiline />
            <TextInput source="project_pdf" type="url" />
            <NumberInput source="duration" label="Duration (Days)" />
            <TextInput source="difficulty" />
            <TextInput source="licensing" />
            <TextInput source="usage_rights" />
            <SelectInput source="client_type" choices={[
                { id: 'startup', name: 'Startup' },
                { id: 'sme', name: 'SME' },
                { id: 'corporate', name: 'Corporate' },
                { id: 'ngo', name: 'NGO' },
                { id: 'government', name: 'Government' },
            ]} />
            <SelectInput source="client_region" choices={[
                { id: 'cambodia', name: 'Cambodia' },
                { id: 'southeast_asia', name: 'Southeast Asia' },
                { id: 'global', name: 'Global' },
            ]} />
            <NumberInput source="calculated_rate" />
            <TextInput source="result" multiline />
        </SimpleForm>
    </Create>
);

export const ProjectEdit = () => (
    <Edit>
        <SimpleForm>
            <TextInput source="id" disabled />
            <ReferenceField source="user_id" reference="users" link="show">
                <TextField source="email" />
            </ReferenceField>
            <TextInput source="project_name" required />
            <TextInput source="title" />
            <TextInput source="description" multiline />
            <TextInput source="project_pdf" type="url" />
            <NumberInput source="duration" label="Duration (Days)" />
            <TextInput source="difficulty" />
            <TextInput source="licensing" />
            <TextInput source="usage_rights" />
            <SelectInput source="client_type" choices={[
                { id: 'startup', name: 'Startup' },
                { id: 'sme', name: 'SME' },
                { id: 'corporate', name: 'Corporate' },
                { id: 'ngo', name: 'NGO' },
                { id: 'government', name: 'Government' },
            ]} />
            <SelectInput source="client_region" choices={[
                { id: 'cambodia', name: 'Cambodia' },
                { id: 'southeast_asia', name: 'Southeast Asia' },
                { id: 'global', name: 'Global' },
            ]} />
            <NumberInput source="calculated_rate" />
            <TextInput source="result" multiline />
        </SimpleForm>
    </Edit>
);

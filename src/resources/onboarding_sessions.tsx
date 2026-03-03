import {
    List,
    Datagrid,
    TextField,
    DateField,
    ShowButton,
    Show,
    SimpleShowLayout,
    NumberField,
    EditButton,
    Create,
    Edit,
    SimpleForm,
    TextInput,
    NumberInput,
    SelectInput,
    DateTimeInput,
    ReferenceField,
    SearchInput,
    TopToolbar,
    FilterButton,
    CreateButton,
    ExportButton,
    BulkDeleteButton,
    BulkExportButton,
} from 'react-admin';

const onboardingFilters = [
    <SearchInput source="q" alwaysOn />,
    <SelectInput source="status" choices={[
        { id: 'in_progress', name: 'In Progress' },
        { id: 'completed', name: 'Completed' },
        { id: 'abandoned', name: 'Abandoned' },
    ]} />,
];

const OnboardingListActions = () => (
    <TopToolbar>
        <FilterButton />
        <CreateButton />
        <ExportButton />
    </TopToolbar>
);

const OnboardingBulkActions = () => (
    <>
        <BulkExportButton />
        <BulkDeleteButton />
    </>
);

export const OnboardingSessionList = () => (
    <List filters={onboardingFilters} actions={<OnboardingListActions />} sort={{ field: 'started_at', order: 'DESC' }}>
        <Datagrid bulkActionButtons={<OnboardingBulkActions />}>
            <ReferenceField source="user_id" reference="users" link="show" label="User">
                <TextField source="email" />
            </ReferenceField>
            <TextField source="status" />
            <DateField source="started_at" label="Started" />
            <ShowButton />
            <EditButton />
        </Datagrid>
    </List>
);

export const OnboardingSessionShow = () => (
    <Show>
        <SimpleShowLayout>
            <TextField source="id" />
            <TextField source="user_id" />
            <TextField source="status" />
            <NumberField source="current_question_index" />
            <TextField source="questions" />
            <TextField source="collected_data" />
            <DateField source="started_at" showTime />
            <DateField source="completed_at" showTime />
        </SimpleShowLayout>
    </Show>
);

export const OnboardingSessionCreate = () => (
    <Create>
        <SimpleForm>
            <TextInput source="user_id" required />
            <SelectInput source="status" choices={[
                { id: 'in_progress', name: 'In Progress' },
                { id: 'completed', name: 'Completed' },
                { id: 'abandoned', name: 'Abandoned' },
            ]} defaultValue="in_progress" required />
            <NumberInput source="current_question_index" defaultValue={0} min={0} />
            <TextInput source="questions" multiline defaultValue="[]" />
            <TextInput source="collected_data" multiline defaultValue="{}" />
        </SimpleForm>
    </Create>
);

export const OnboardingSessionEdit = () => (
    <Edit>
        <SimpleForm>
            <TextInput source="id" disabled />
            <TextInput source="user_id" disabled />
            <SelectInput source="status" choices={[
                { id: 'in_progress', name: 'In Progress' },
                { id: 'completed', name: 'Completed' },
                { id: 'abandoned', name: 'Abandoned' },
            ]} required />
            <NumberInput source="current_question_index" min={0} />
            <TextInput source="questions" multiline />
            <TextInput source="collected_data" multiline />
            <DateTimeInput source="started_at" />
            <DateTimeInput source="completed_at" />
        </SimpleForm>
    </Edit>
);

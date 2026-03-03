import {
    List,
    Datagrid,
    TextField,
    NumberField,
    DateField,
    EditButton,
    ShowButton,
    Show,
    SimpleShowLayout,
    Create,
    Edit,
    SimpleForm,
    NumberInput,
    SelectInput,
    ReferenceField,
    ReferenceInput,
    SearchInput,
    TopToolbar,
    FilterButton,
    CreateButton,
    ExportButton,
    BulkDeleteButton,
    BulkExportButton,
} from 'react-admin';

const benchmarkFilters = [
    <SearchInput source="q" alwaysOn />,
    <SelectInput source="seniority_level" choices={[
        { id: 'junior', name: 'Junior' },
        { id: 'mid', name: 'Mid' },
        { id: 'senior', name: 'Senior' },
        { id: 'expert', name: 'Expert' },
    ]} />,
    <SelectInput source="region" choices={[
        { id: 'cambodia', name: 'Cambodia' },
        { id: 'southeast_asia', name: 'Southeast Asia' },
        { id: 'global', name: 'Global' },
    ]} />,
];

const BenchmarkListActions = () => (
    <TopToolbar>
        <FilterButton />
        <CreateButton />
        <ExportButton />
    </TopToolbar>
);

const BenchmarkBulkActions = () => (
    <>
        <BulkExportButton />
        <BulkDeleteButton />
    </>
);

export const BenchmarkList = () => (
    <List filters={benchmarkFilters} actions={<BenchmarkListActions />} sort={{ field: 'last_updated', order: 'DESC' }}>
        <Datagrid bulkActionButtons={<BenchmarkBulkActions />}>
            <ReferenceField source="category_id" reference="category" link="show" label="Category">
                <TextField source="category_name" />
            </ReferenceField>
            <TextField source="seniority_level" label="Seniority" />
            <TextField source="region" />
            <NumberField source="median_hourly_rate" label="Median Rate" options={{ style: 'currency', currency: 'USD' }} />
            <DateField source="last_updated" label="Updated" />
            <ShowButton />
            <EditButton />
        </Datagrid>
    </List>
);

export const BenchmarkShow = () => (
    <Show>
        <SimpleShowLayout>
            <TextField source="id" />
            <ReferenceField source="category_id" reference="category" link="show">
                <TextField source="category_name" />
            </ReferenceField>
            <TextField source="seniority_level" />
            <TextField source="region" />
            <NumberField source="median_hourly_rate" options={{ style: 'currency', currency: 'USD' }} />
            <NumberField source="percentile_75_rate" options={{ style: 'currency', currency: 'USD' }} />
            <NumberField source="sample_size" />
            <DateField source="last_updated" />
        </SimpleShowLayout>
    </Show>
);

export const BenchmarkCreate = () => (
    <Create>
        <SimpleForm>
            <ReferenceInput source="category_id" reference="category">
                <SelectInput optionText="category_name" required />
            </ReferenceInput>
            <SelectInput source="seniority_level" required choices={[
                { id: 'junior', name: 'Junior' },
                { id: 'mid', name: 'Mid' },
                { id: 'senior', name: 'Senior' },
                { id: 'expert', name: 'Expert' },
            ]} />
            <SelectInput source="region" required choices={[
                { id: 'cambodia', name: 'Cambodia' },
                { id: 'southeast_asia', name: 'Southeast Asia' },
                { id: 'global', name: 'Global' },
            ]} />
            <NumberInput source="median_hourly_rate" required />
            <NumberInput source="percentile_75_rate" required />
            <NumberInput source="sample_size" />
        </SimpleForm>
    </Create>
);

export const BenchmarkEdit = () => (
    <Edit>
        <SimpleForm>
            <ReferenceField source="category_id" reference="category" link="show">
                <TextField source="category_name" />
            </ReferenceField>
            <SelectInput source="seniority_level" disabled choices={[
                { id: 'junior', name: 'Junior' },
                { id: 'mid', name: 'Mid' },
                { id: 'senior', name: 'Senior' },
                { id: 'expert', name: 'Expert' },
            ]} />
            <SelectInput source="region" disabled choices={[
                { id: 'cambodia', name: 'Cambodia' },
                { id: 'southeast_asia', name: 'Southeast Asia' },
                { id: 'global', name: 'Global' },
            ]} />
            <NumberInput source="median_hourly_rate" required />
            <NumberInput source="percentile_75_rate" required />
            <NumberInput source="sample_size" />
        </SimpleForm>
    </Edit>
);

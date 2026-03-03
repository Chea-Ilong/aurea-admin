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
    NumberInput
} from 'react-admin';

export const ProjectDeliverableList = () => (
    <List>
        <Datagrid>
            <TextField source="project_id" label="Project" />
            <TextField source="deliverable_type" label="Type" />
            <NumberField source="quantity" />
            <DateField source="created_at" label="Created" />
            <ShowButton />
            <EditButton />
        </Datagrid>
    </List>
);

export const ProjectDeliverableShow = () => (
    <Show>
        <SimpleShowLayout>
            <TextField source="id" />
            <TextField source="project_id" />
            <TextField source="deliverable_type" />
            <NumberField source="quantity" />
            <TextField source="items" />
            <DateField source="created_at" />
            <DateField source="updated_at" />
        </SimpleShowLayout>
    </Show>
);

export const ProjectDeliverableCreate = () => (
    <Create>
        <SimpleForm>
            <TextInput source="project_id" required />
            <TextInput source="deliverable_type" required />
            <NumberInput source="quantity" required min={1} />
            <TextInput source="items" multiline helperText='JSON format string array: ["Item 1", "Item 2"]' />
        </SimpleForm>
    </Create>
);

export const ProjectDeliverableEdit = () => (
    <Edit>
        <SimpleForm>
            <TextInput source="id" disabled />
            <TextInput source="project_id" disabled />
            <TextInput source="deliverable_type" required />
            <NumberInput source="quantity" required min={1} />
            <TextInput source="items" multiline helperText='JSON format string array: ["Item 1", "Item 2"]' />
        </SimpleForm>
    </Edit>
);

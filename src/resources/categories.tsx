import {
    List,
    Datagrid,
    TextField,
    DateField,
    EditButton,
    ShowButton,
    Show,
    SimpleShowLayout,
    Create,
    Edit,
    SimpleForm,
    TextInput
} from 'react-admin';

export const CategoryList = () => (
    <List>
        <Datagrid>
            <TextField source="category_name" label="Category" />
            <DateField source="created_at" label="Created" />
            <ShowButton />
            <EditButton />
        </Datagrid>
    </List>
);

export const CategoryShow = () => (
    <Show>
        <SimpleShowLayout>
            <TextField source="id" />
            <TextField source="category_name" />
            <DateField source="created_at" />
        </SimpleShowLayout>
    </Show>
);

export const CategoryCreate = () => (
    <Create>
        <SimpleForm>
            <TextInput source="category_name" required />
        </SimpleForm>
    </Create>
);

export const CategoryEdit = () => (
    <Edit>
        <SimpleForm>
            <TextInput source="id" disabled />
            <TextInput source="category_name" required />
        </SimpleForm>
    </Edit>
);

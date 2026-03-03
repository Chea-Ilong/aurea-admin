import {
    List,
    Datagrid,
    TextField,
    DateField,
    Create,
    SimpleForm,
    TextInput,
    Edit,
    ShowButton,
    EditButton,
    Show,
    SimpleShowLayout
} from 'react-admin';

export const UserCategoryList = () => (
    <List>
        <Datagrid>
            <TextField source="portfolio_id" label="Portfolio" />
            <TextField source="category_id" label="Category" />
            <DateField source="created_at" label="Created" />
            <ShowButton />
            <EditButton />
        </Datagrid>
    </List>
);

export const UserCategoryShow = () => (
    <Show>
        <SimpleShowLayout>
            <TextField source="portfolio_id" />
            <TextField source="category_id" />
            <DateField source="created_at" />
        </SimpleShowLayout>
    </Show>
);

export const UserCategoryCreate = () => (
    <Create>
        <SimpleForm>
            <TextInput source="portfolio_id" required />
            <TextInput source="category_id" required />
        </SimpleForm>
    </Create>
);

export const UserCategoryEdit = () => (
    <Edit>
        <SimpleForm>
            <TextInput source="portfolio_id" disabled />
            <TextInput source="category_id" required />
        </SimpleForm>
    </Edit>
);

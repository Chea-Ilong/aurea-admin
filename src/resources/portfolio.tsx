import {
    List,
    Datagrid,
    TextField,
    UrlField,
    BooleanField,
    DateField,
    ShowButton,
    Show,
    SimpleShowLayout,
    EditButton,
    Create,
    Edit,
    SimpleForm,
    TextInput,
    BooleanInput
} from 'react-admin';

export const PortfolioList = () => (
    <List>
        <Datagrid>
            <TextField source="user_id" label="User ID" />
            <UrlField source="portfolio_url" label="URL" />
            <BooleanField source="is_public" label="Public" />
            <DateField source="created_at" label="Created" />
            <ShowButton />
            <EditButton />
        </Datagrid>
    </List>
);

export const PortfolioShow = () => (
    <Show>
        <SimpleShowLayout>
            <TextField source="id" />
            <TextField source="user_id" />
            <UrlField source="portfolio_url" />
            <UrlField source="portfolio_cover_url" />
            <BooleanField source="is_public" />
            <DateField source="created_at" />
            <DateField source="updated_at" />
        </SimpleShowLayout>
    </Show>
);

export const PortfolioCreate = () => (
    <Create>
        <SimpleForm>
            <TextInput source="user_id" required />
            <TextInput source="portfolio_url" type="url" />
            <TextInput source="portfolio_cover_url" type="url" />
            <BooleanInput source="is_public" defaultValue={false} />
        </SimpleForm>
    </Create>
);

export const PortfolioEdit = () => (
    <Edit>
        <SimpleForm>
            <TextInput source="id" disabled />
            <TextInput source="user_id" disabled />
            <TextInput source="portfolio_url" type="url" />
            <TextInput source="portfolio_cover_url" type="url" />
            <BooleanInput source="is_public" />
        </SimpleForm>
    </Edit>
);

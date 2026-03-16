import {
    List,
    Datagrid,
    TextField,
    EmailField,
    DateField,
    ShowButton,
    EditButton,
    Show,
    SimpleShowLayout,
    Edit,
    SimpleForm,
    TextInput,
    SelectInput,
    BooleanField,
    BooleanInput,
    Create,
    SearchInput,
    TopToolbar,
    FilterButton,
    CreateButton,
    ExportButton,
    BulkDeleteButton,
    BulkExportButton,
} from 'react-admin';

const userFilters = [
    <SearchInput source="q" alwaysOn />,
    <SelectInput source="auth_provider" choices={[
        { id: 'email', name: 'Email' },
        { id: 'google', name: 'Google' },
    ]} />,
];

const UserListActions = () => (
    <TopToolbar>
        <FilterButton />
        <CreateButton />
        <ExportButton />
    </TopToolbar>
);

const UserBulkActions = () => (
    <>
        <BulkExportButton />
        <BulkDeleteButton />
    </>
);

export const UserList = () => (
    <List filters={userFilters} actions={<UserListActions />} sort={{ field: 'created_at', order: 'DESC' }}>
        <Datagrid bulkActionButtons={<UserBulkActions />}>
            <EmailField source="email" />
            <TextField source="first_name" label="First Name" />
            <TextField source="last_name" label="Last Name" />
            <TextField source="auth_provider" label="Provider" />
            <TextField source="role" label="Role" />
            <BooleanField source="email_verified" label="Verified" />
            <DateField source="created_at" label="Joined" />
            <ShowButton />
            <EditButton />
        </Datagrid>
    </List>
);

export const UserShow = () => (
    <Show>
        <SimpleShowLayout>
            <TextField source="id" />
            <EmailField source="email" />
            <TextField source="first_name" />
            <TextField source="last_name" />
            <TextField source="auth_provider" />
            <TextField source="role" />
            <TextField source="google_id" />
            <BooleanField source="email_verified" />
            <TextField source="verification_otp" />
            <DateField source="verify_otp_expired" showTime />
            <TextField source="password_reset_token" />
            <DateField source="password_reset_expires" showTime />
            <DateField source="created_at" showTime />
            <DateField source="updated_at" showTime />
            <DateField source="last_login_at" showTime />
        </SimpleShowLayout>
    </Show>
);

export const UserCreate = () => (
    <Create>
        <SimpleForm>
            <TextInput source="email" type="email" required />
            <TextInput source="password" type="password" required />
            <TextInput source="first_name" />
            <TextInput source="last_name" />
            <SelectInput source="auth_provider" choices={[
                { id: 'email', name: 'Email' },
                { id: 'google', name: 'Google' },
            ]} defaultValue="email" />
            <SelectInput source="role" choices={[
                { id: 'user', name: 'User' },
                { id: 'admin', name: 'Admin' },
            ]} defaultValue="user" />
            <TextInput source="google_id" />
        </SimpleForm>
    </Create>
);

export const UserEdit = () => (
    <Edit>
        <SimpleForm>
            <TextInput source="id" disabled />
            <TextInput source="email" type="email" />
            <TextInput source="first_name" />
            <TextInput source="last_name" />
            <SelectInput source="auth_provider" choices={[
                { id: 'email', name: 'Email' },
                { id: 'google', name: 'Google' },
            ]} />
            <SelectInput source="role" choices={[
                { id: 'user', name: 'User' },
                { id: 'admin', name: 'Admin' },
            ]} />
            <TextInput source="google_id" />
            <BooleanInput source="email_verified" />
            <TextInput source="verification_otp" />
            <TextInput source="verify_otp_expired" label="OTP Expiry (ISO8601)" />
            <TextInput source="password_reset_token" />
            <TextInput source="password_reset_expires" label="Reset Expiry (ISO8601)" />
        </SimpleForm>
    </Edit>
);

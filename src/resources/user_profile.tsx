import {
    List,
    Datagrid,
    TextField,
    NumberField,
    DateField,
    ShowButton,
    Show,
    SimpleShowLayout,
    UrlField,
    EditButton,
    Create,
    Edit,
    SimpleForm,
    TextInput,
    NumberInput,
    SelectInput
} from 'react-admin';

export const UserProfileList = () => (
    <List>
        <Datagrid>
            <TextField source="user_id" label="User ID" />
            <TextField source="seniority_level" label="Seniority" />
            <NumberField source="experience_years" label="Exp. (yrs)" />
            <TextField source="location" />
            <ShowButton />
            <EditButton />
        </Datagrid>
    </List>
);

export const UserProfileShow = () => (
    <Show>
        <SimpleShowLayout>
            <TextField source="id" />
            <TextField source="user_id" />
            <TextField source="bio" />
            <TextField source="skills" />
            <TextField source="location" />
            <NumberField source="experience_years" />
            <TextField source="seniority_level" />
            <TextField source="social_links" />
            <UrlField source="profile_avatar" />
            <DateField source="created_at" />
            <DateField source="updated_at" />
        </SimpleShowLayout>
    </Show>
);

export const UserProfileCreate = () => (
    <Create>
        <SimpleForm>
            <TextInput source="user_id" required />
            <TextInput source="bio" multiline />
            <TextInput source="skills" multiline helperText='JSON array string: ["UI/UX", "Figma"]' />
            <TextInput source="location" />
            <NumberInput source="experience_years" min={0} />
            <SelectInput source="seniority_level" choices={[
                { id: 'junior', name: 'Junior' },
                { id: 'mid', name: 'Mid' },
                { id: 'senior', name: 'Senior' },
                { id: 'expert', name: 'Expert' }
            ]} />
            <TextInput source="social_links" multiline helperText='JSON format array' />
            <TextInput source="profile_avatar" type="url" />
        </SimpleForm>
    </Create>
);

export const UserProfileEdit = () => (
    <Edit>
        <SimpleForm>
            <TextInput source="id" disabled />
            <TextInput source="user_id" disabled />
            <TextInput source="bio" multiline />
            <TextInput source="skills" multiline helperText='JSON array string: ["UI/UX", "Figma"]' />
            <TextInput source="location" />
            <NumberInput source="experience_years" min={0} />
            <SelectInput source="seniority_level" choices={[
                { id: 'junior', name: 'Junior' },
                { id: 'mid', name: 'Mid' },
                { id: 'senior', name: 'Senior' },
                { id: 'expert', name: 'Expert' }
            ]} />
            <TextInput source="social_links" multiline helperText='JSON format array' />
            <TextInput source="profile_avatar" type="url" />
        </SimpleForm>
    </Edit>
);

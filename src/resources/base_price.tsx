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

export const BasePriceList = () => (
    <List>
        <Datagrid>
            <TextField source="user_id" label="User" />
            <NumberField source="base_rate_result" label="Base Rate" options={{ style: 'currency', currency: 'USD' }} />
            <NumberField source="profit_margin" label="Margin" />
            <DateField source="created_at" label="Created" />
            <ShowButton />
            <EditButton />
        </Datagrid>
    </List>
);

export const BasePriceShow = () => (
    <Show>
        <SimpleShowLayout>
            <TextField source="id" />
            <TextField source="user_id" />
            <NumberField source="base_rate_result" options={{ style: 'currency', currency: 'USD' }} />
            <NumberField source="profit_margin" />
            <NumberField source="annual_rent" options={{ style: 'currency', currency: 'USD' }} />
            <NumberField source="equipment_cost" options={{ style: 'currency', currency: 'USD' }} />
            <NumberField source="labor_cost" options={{ style: 'currency', currency: 'USD' }} />
            <NumberField source="annual_salary" options={{ style: 'currency', currency: 'USD' }} />
            <NumberField source="billable_hours" />
            <DateField source="created_at" />
            <DateField source="updated_at" />
        </SimpleShowLayout>
    </Show>
);

export const BasePriceCreate = () => (
    <Create>
        <SimpleForm>
            <TextInput source="user_id" required />
            <NumberInput source="base_rate_result" />
            <NumberInput source="profit_margin" step={0.01} />
            <NumberInput source="annual_rent" />
            <NumberInput source="equipment_cost" />
            <NumberInput source="labor_cost" />
            <NumberInput source="annual_salary" />
            <NumberInput source="billable_hours" />
        </SimpleForm>
    </Create>
);

export const BasePriceEdit = () => (
    <Edit>
        <SimpleForm>
            <TextInput source="id" disabled />
            <TextInput source="user_id" disabled />
            <NumberInput source="base_rate_result" />
            <NumberInput source="profit_margin" step={0.01} />
            <NumberInput source="annual_rent" />
            <NumberInput source="equipment_cost" />
            <NumberInput source="labor_cost" />
            <NumberInput source="annual_salary" />
            <NumberInput source="billable_hours" />
        </SimpleForm>
    </Edit>
);

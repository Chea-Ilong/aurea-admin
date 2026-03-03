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
    SelectInput
} from 'react-admin';

export const PricingProfileList = () => (
    <List>
        <Datagrid>
            <TextField source="user_id" label="User" />
            <NumberField source="base_hourly_rate" label="Hourly Rate" options={{ style: 'currency', currency: 'USD' }} />
            <TextField source="seniority_level" label="Seniority" />
            <DateField source="created_at" label="Created" />
            <ShowButton />
            <EditButton />
        </Datagrid>
    </List>
);

export const PricingProfileShow = () => (
    <Show>
        <SimpleShowLayout>
            <TextField source="id" />
            <TextField source="user_id" />
            <NumberField source="base_hourly_rate" options={{ style: 'currency', currency: 'USD' }} />
            <NumberField source="desired_monthly_income" options={{ style: 'currency', currency: 'USD' }} />
            <NumberField source="billable_hours_per_month" />
            <NumberField source="profit_margin" />
            <TextField source="seniority_level" />
            <NumberField source="experience_years" />
            <NumberField source="fixed_cost_rent" options={{ style: 'currency', currency: 'USD' }} />
            <NumberField source="fixed_cost_equipment" options={{ style: 'currency', currency: 'USD' }} />
            <NumberField source="fixed_cost_insurance" options={{ style: 'currency', currency: 'USD' }} />
            <NumberField source="fixed_cost_utilities" options={{ style: 'currency', currency: 'USD' }} />
            <NumberField source="fixed_cost_taxes" options={{ style: 'currency', currency: 'USD' }} />
            <NumberField source="variable_cost_materials" options={{ style: 'currency', currency: 'USD' }} />
            <NumberField source="variable_cost_outsourcing" options={{ style: 'currency', currency: 'USD' }} />
            <NumberField source="variable_cost_marketing" options={{ style: 'currency', currency: 'USD' }} />
            <DateField source="created_at" />
            <DateField source="updated_at" />
        </SimpleShowLayout>
    </Show>
);

export const PricingProfileCreate = () => (
    <Create>
        <SimpleForm>
            <TextInput source="user_id" required />
            <NumberInput source="fixed_cost_rent" defaultValue={0} />
            <NumberInput source="fixed_cost_equipment" defaultValue={0} />
            <NumberInput source="fixed_cost_insurance" defaultValue={0} />
            <NumberInput source="fixed_cost_utilities" defaultValue={0} />
            <NumberInput source="fixed_cost_taxes" defaultValue={0} />
            <NumberInput source="variable_cost_materials" defaultValue={0} />
            <NumberInput source="variable_cost_outsourcing" defaultValue={0} />
            <NumberInput source="variable_cost_marketing" defaultValue={0} />
            <NumberInput source="desired_monthly_income" required min={0.01} />
            <NumberInput source="billable_hours_per_month" required min={1} max={744} />
            <NumberInput source="profit_margin" required min={0} max={1} step={0.01} />
            <NumberInput source="experience_years" min={0} defaultValue={0} />
            <SelectInput source="seniority_level" choices={[
                { id: 'junior', name: 'Junior' },
                { id: 'mid', name: 'Mid' },
                { id: 'senior', name: 'Senior' },
                { id: 'expert', name: 'Expert' }
            ]} />
            <NumberInput source="base_hourly_rate" />
        </SimpleForm>
    </Create>
);

export const PricingProfileEdit = () => (
    <Edit>
        <SimpleForm>
            <TextInput source="id" disabled />
            <TextInput source="user_id" disabled />
            <NumberInput source="fixed_cost_rent" />
            <NumberInput source="fixed_cost_equipment" />
            <NumberInput source="fixed_cost_insurance" />
            <NumberInput source="fixed_cost_utilities" />
            <NumberInput source="fixed_cost_taxes" />
            <NumberInput source="variable_cost_materials" />
            <NumberInput source="variable_cost_outsourcing" />
            <NumberInput source="variable_cost_marketing" />
            <NumberInput source="desired_monthly_income" required min={0.01} />
            <NumberInput source="billable_hours_per_month" required min={1} max={744} />
            <NumberInput source="profit_margin" required min={0} max={1} step={0.01} />
            <NumberInput source="experience_years" min={0} />
            <SelectInput source="seniority_level" choices={[
                { id: 'junior', name: 'Junior' },
                { id: 'mid', name: 'Mid' },
                { id: 'senior', name: 'Senior' },
                { id: 'expert', name: 'Expert' }
            ]} />
            <NumberInput source="base_hourly_rate" />
        </SimpleForm>
    </Edit>
);

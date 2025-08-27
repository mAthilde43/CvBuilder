import { Formation } from "@/type";
import { Plus } from "lucide-react";
import React, { useState } from "react";

type Props = {
  formations: Formation[];
  setFormations: (formations: Formation[]) => void;
};

const FormationForm: React.FC<Props> = ({ formations, setFormations }) => {
  const [newFormation, setNewFormation] = useState<Formation>({
    school: "",
    degree: "",
    startDate: "",
    endDate: "",
    description: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    field: keyof Formation
  ) => {
    setNewFormation({ ...newFormation, [field]: e.target.value });
  };

  const handleAddFormation = () => {
    setFormations([...formations, newFormation]);
    setNewFormation({
      school: "",
      degree: "",
      startDate: "",
      endDate: "",
      description: "",
    });
  };

  return (
    <div>
      <div className="flex flex-col gap-4 ">
        <div className="flex justify-between">
          <input
            type="text"
            placeholder="Nom de l'école"
            value={newFormation.school}
            onChange={(e) => handleChange(e, "school")}
            className="input input-bordered w-full"
          />
          <input
            type="text"
            placeholder="Diplôme"
            value={newFormation.degree}
            onChange={(e) => handleChange(e, "degree")}
            className="input input-bordered w-full ml-4"
          />
        </div>

        <div className="flex justify-between">
          <input
            type="text"
            placeholder="Date de début"
            onFocus={(e) => (e.target.type = "date")}
            onBlur={(e) => {
              if (!e.target.value) e.target.type = "text";
            }}
            value={newFormation.startDate}
            onChange={(e) => handleChange(e, "startDate")}
            className="input input-bordered w-full"
          />
          <input
            type="text"
            placeholder="Date de fin"
            onFocus={(e) => (e.target.type = "date")}
            onBlur={(e) => {
              if (!e.target.value) e.target.type = "text";
            }}
            value={newFormation.endDate}
            onChange={(e) => handleChange(e, "endDate")}
            className="input input-bordered w-full ml-4"
          />
        </div>

        <textarea
          placeholder="Description"
          value={newFormation.description}
          onChange={(e) => handleChange(e, "description")}
          className="input input-bordered w-full "
        ></textarea>
      </div>

      <button
        onClick={handleAddFormation}
        className="btn btn-primary rounded-2xl mt-4"
      >
        Ajouter
        <Plus className="w-4" />
      </button>
    </div>
  );
};

export default FormationForm;
